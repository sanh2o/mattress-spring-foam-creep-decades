import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sagMm, yearsToThreshold } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const dens = [25,40,50,65,75];
const rows = data.materials.map((m,i)=>({ ...m, d: dens[i], s8: sagMm(8,85,dens[i]), y15: yearsToThreshold(15,85,dens[i]), y38: yearsToThreshold(38,85,dens[i]) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['material,density_kgm3,sag_8yr_mm,yrs_comfort_15mm,yrs_warranty_38mm', ...rows.map(r=>`${r.id},${r.d},${r.s8.toFixed(1)},${r.y15.toFixed(1)},${r.y38.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Mattress Warranty Sagging Trap', '',
  `For an 85 kg sleeper on **40 kg/m³ standard memory foam**, noticeable **15 mm comfort sag** arrives in **${rows[1].y15.toFixed(1)} years** — while the **38 mm (1.5 in) unloaded warranty bar** takes **${rows[1].y38.toFixed(1)} years**, leaving a massive dead-zone where the bed feels worn out yet legally passes inspection.`, '',
  '## What This Calculation Cannot Say',
  '- Real ASTM F1566 rollator testing measures loaded deflection softening (ILD loss) too, which most consumer warranties exclude.',
  '- Rotation frequency and slat spacing dramatically alter local creep rates.', ''
].join('\n'));
console.log('Wrote mattress creep results');
