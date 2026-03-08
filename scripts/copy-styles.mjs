import { copyFileSync } from 'fs';
copyFileSync('src/styles.css', 'dist/styles.css');
console.log('✔ Copied src/styles.css → dist/styles.css');