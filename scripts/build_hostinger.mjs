import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const hostingerSrcDir = path.join(rootDir, 'hostinger');
const outDir = path.join(rootDir, 'dist-hostinger');
const siteDataSrc = path.join(rootDir, 'src', 'config', 'siteData.json');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

const copyRecursive = (src, dest) => {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
};

// Clean & assemble dist-hostinger/
fs.rmSync(outDir, { recursive: true, force: true });
copyRecursive(distDir, outDir);
copyRecursive(hostingerSrcDir, outDir);

// Seed live editable siteData.json for Hostinger PHP storage
const dataDestDir = path.join(outDir, 'api', 'data');
fs.mkdirSync(dataDestDir, { recursive: true });
fs.copyFileSync(siteDataSrc, path.join(dataDestDir, 'siteData.json'));

console.log('\nHostinger standalone bundle created at: dist-hostinger/');
console.log('Upload all contents of dist-hostinger/ into your Hostinger public_html/ folder.');
console.log('Then rename/create api/secrets.php from api/secrets.example.php on Hostinger.');
