import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// Keep the temporary server bundle outside the published site but within
// the package so Node can resolve the same React dependencies as the client.
const serverDir = await mkdtemp('.prerender-');
try {
  await build({
    build: { ssr: 'src/entry-server.tsx', outDir: serverDir, copyPublicDir: false },
  });
  const { render } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);
  const htmlPath = 'dist/index.html';
  const template = await readFile(htmlPath, 'utf8');
  const marker = '<!--portfolio-content-->';
  if (!template.includes(marker)) throw new Error('Missing portfolio content marker in built HTML.');
  await writeFile(htmlPath, template.replace(marker, () => render()));
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
