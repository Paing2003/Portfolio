/**
 * Builds the résumé PDF file straight from the portfolio data.
 *
 *   npm run generate-resume   # run it manually
 *   npm run build             # runs it automatically via "prebuild"
 *
 * Output: public/<profileData.resumeFileName>  (served at /<resumeFileName>)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profileData } from '../src/data/portfolioData.js';
import { buildResumePdfBytes } from '../src/utils/downloadResumePdf.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(projectRoot, 'public');
const fileName = profileData.resumeFileName || 'Resume.pdf';
const outputFile = path.join(outputDir, fileName);

mkdirSync(outputDir, { recursive: true });

const bytes = buildResumePdfBytes();
writeFileSync(outputFile, bytes);

console.log(
  `Résumé PDF written: public/${fileName} (${(bytes.length / 1024).toFixed(1)} kB)`
);
