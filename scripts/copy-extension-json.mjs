import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = fileURLToPath(new URL('..', import.meta.url));
mkdirSync(path.join(pkgRoot, 'dist'), { recursive: true });
copyFileSync(path.join(pkgRoot, 'extension.json'), path.join(pkgRoot, 'dist', 'extension.json'));
