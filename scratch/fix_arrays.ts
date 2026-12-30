import fs from 'node:fs';

function moveBlockBefore(file: string, beforeNeedle: string, marker: string) {
  let raw = fs.readFileSync(file, 'utf8');
  const idx = raw.lastIndexOf(marker);
  if (idx === -1) throw new Error(`marker not found in ${file}`);
  const blockStart = raw.lastIndexOf('{', idx);
  if (blockStart === -1) throw new Error(`blockStart not found in ${file}`);
  const block = '  ' + raw.slice(blockStart).trimEnd();
  raw = raw.slice(0, blockStart).replace(/[\r\n ]+$/, '') + '\r\n';
  const targetIdx = raw.indexOf(beforeNeedle);
  if (targetIdx === -1) throw new Error(`beforeNeedle not found in ${file}`);
  const normalizedBlock = block.replace(/\r?\n/g, '\r\n');
  raw = raw.slice(0, targetIdx) + normalizedBlock + '\r\n' + raw.slice(targetIdx);
  fs.writeFileSync(file, raw, 'utf8');
  console.log(`Fixed ${file}`);
}

moveBlockBefore(
  'src/data/academyData.ts',
  "  {\r\n    id: 'med-imagenes-ia',",
  "id: 'med-series-animadas-ia'"
);

moveBlockBefore(
  'src/data/collectionBridge.ts',
  "  {\r\n    collectionCode: 'NX-MP-101',",
  "collectionCode: 'NX-SA-101'"
);
