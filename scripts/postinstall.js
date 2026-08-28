const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

const filesToCopy = [
  {
    src: path.join(projectRoot, 'node_modules', '@tailwindcss', 'oxide-win32-x64-msvc', 'tailwindcss-oxide.win32-x64-msvc.node'),
    dest: path.join(projectRoot, 'node_modules', '@tailwindcss', 'oxide', 'tailwindcss-oxide.win32-x64-msvc.node')
  },
  {
    src: path.join(projectRoot, 'node_modules', 'lightningcss-win32-x64-msvc', 'lightningcss.win32-x64-msvc.node'),
    dest: path.join(projectRoot, 'node_modules', 'lightningcss', 'lightningcss.win32-x64-msvc.node')
  }
];

for (const { src, dest } of filesToCopy) {
  if (fs.existsSync(src)) {
    try {
      fs.copyFileSync(src, dest);
      console.log(`Successfully copied native binary: ${path.basename(dest)}`);
    } catch (err) {
      console.error(`Failed to copy ${path.basename(dest)}:`, err.message);
    }
  }
}
