import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '..');
const distDir = path.join(clientDir, 'dist');
const tmpSsrDir = path.join(clientDir, '.prerender-tmp');
const distHtmlPath = path.join(distDir, 'index.html');

async function prerender() {
  if (!fs.existsSync(distHtmlPath)) {
    throw new Error(`Expected built index.html at ${distHtmlPath}. Run "vite build" first.`);
  }

  // 1. Build SSR entry using Vite
  await build({
    root: clientDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-prerender.jsx',
      outDir: '.prerender-tmp',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm'
        }
      }
    }
  });

  try {
    // 2. Load compiled SSR bundle and render React tree to static HTML
    const entryFile = fs.readdirSync(tmpSsrDir).find((f) => f.startsWith('entry-prerender') && f.endsWith('.js'));
    if (!entryFile) {
      throw new Error('Prerender SSR entry output was not generated.');
    }

    const { render } = await import(pathToFileURL(path.join(tmpSsrDir, entryFile)).href);
    let appHtml = render();

    // Ensure Framer Motion whileInView initial opacity:0 styles don't hide static HTML for no-JS crawlers
    appHtml = appHtml.replace(/style="([^"]*)"/g, (full, styleBody) => {
      const updated = styleBody.replace(/opacity:\s*0(?:\.0+)?\s*(;?)/gi, 'opacity:1$1');
      return `style="${updated}"`;
    });

    // 3. Inject static HTML into dist/index.html
    const templateHtml = fs.readFileSync(distHtmlPath, 'utf8');
    if (!templateHtml.includes('<!--app-html-->')) {
      throw new Error('Placeholder <!--app-html--> not found in dist/index.html.');
    }

    const finalHtml = templateHtml.replace('<!--app-html-->', appHtml);
    fs.writeFileSync(distHtmlPath, finalHtml, 'utf8');
    console.log(`✅ Static SEO prerender complete (${Buffer.byteLength(appHtml, 'utf8')} bytes injected into dist/index.html).`);
  } finally {
    fs.rmSync(tmpSsrDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('❌ Prerender failed:', err);
  process.exit(1);
});
