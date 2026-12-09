import { copyFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await mkdir(output, { recursive: true });
await copyFile(new URL('座位 1.2.html', root), new URL('index.html', output));
await copyFile(new URL('workers/_headers', root), new URL('_headers', output));
await copyFile(new URL('workers/.assetsignore', root), new URL('.assetsignore', output));
