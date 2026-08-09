import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const source = 'C:\\Users\\isaac\\.gemini\\antigravity-ide\\brain\\413e2e63-64b1-4304-b6ac-0d0c80f044a2\\iot_robotics_lab_cmac_1786267867008.png';
const dest = path.join(__dirname, 'public', 'iot_robotics_lab.png');

try {
  fs.copyFileSync(source, dest);
  console.log('✅ Successfully updated the image with the C-MAC logo!');
} catch (error) {
  console.error('❌ Failed to copy image:', error);
}
