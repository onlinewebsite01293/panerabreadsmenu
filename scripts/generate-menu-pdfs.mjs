import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const PDFDocument=require('pdfkit');

const __dirname=path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const records = JSON.parse(fs.readFileSync(path.join(root, 'src/data/menu.json'), 'utf8'));
const outputDirectory = path.join(root, 'public/menu-pdfs');
fs.mkdirSync(outputDirectory, { recursive: true });

function slugify(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function safeText(value) {
  return String(value ?? '').normalize('NFKD').replace(/[^\x20-\xFF]/g, '').trim();
}

function drawHeader(doc, restaurant, itemCount) {
  doc.font('Helvetica-Bold').fontSize(25).fillColor('#172033').text(safeText(restaurant), { continued: true });
  doc.font('Helvetica').fontSize(16).fillColor('#e45b16').text('  MENU');
  doc.moveDown(0.25).font('Helvetica').fontSize(10).fillColor('#64748b').text(`${itemCount} menu items  |  Prices and calories`);
  doc.moveDown(0.65).moveTo(doc.page.margins.left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).strokeColor('#fed7aa').lineWidth(1.5).stroke();
  doc.moveDown(0.8);
}

async function writeMenuPdf(restaurant, slug, items) {
  const file = path.join(outputDirectory, `${slug}-menu.pdf`);
  const doc = new PDFDocument({
    size: 'A4', margin: 48, bufferPages: true,
    info: { Title: `${restaurant} Menu`, Author: 'Fast Food Menu Directory', Subject: `Menu, prices, and calories for ${restaurant}` },
  });
  const output = fs.createWriteStream(file);
  doc.pipe(output);

  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const bottom = doc.page.height - doc.page.margins.bottom;
  const groups = new Map();
  for (const item of items) {
    const category = item.category || 'Menu';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(item);
  }

  const nextPage = () => { doc.addPage(); drawHeader(doc, restaurant, items.length); };
  drawHeader(doc, restaurant, items.length);

  for (const [category, entries] of groups) {
    if (doc.y + 34 > bottom) nextPage();
    const y = doc.y;
    doc.roundedRect(doc.page.margins.left, y, pageWidth, 27, 6).fill('#fff1e6');
    doc.fillColor('#bd4310').font('Helvetica-Bold').fontSize(13).text(safeText(category), doc.page.margins.left + 11, y + 7, { width: pageWidth - 22 });
    doc.y = y + 39;

    for (const item of entries) {
      const description = safeText(item.description);
      const descriptionHeight = description ? doc.font('Helvetica').fontSize(9).heightOfString(description, { width: pageWidth - 20 }) : 0;
      if (doc.y + 35 + descriptionHeight > bottom) nextPage();
      const start = doc.y;
      doc.font('Helvetica-Bold').fontSize(11).fillColor('#172033').text(safeText(item.name), doc.page.margins.left, start, { width: pageWidth - 120 });
      doc.font('Helvetica-Bold').fontSize(11).fillColor('#d94e13').text(`$${Number(item.price || 0).toFixed(2)}`, doc.page.margins.left + pageWidth - 105, start, { width: 105, align: 'right' });
      doc.font('Helvetica').fontSize(9).fillColor('#64748b').text(`${Number(item.calories || 0)} calories`, doc.page.margins.left, start + 15, { width: pageWidth });
      if (description) doc.font('Helvetica').fontSize(9).fillColor('#475569').text(description, doc.page.margins.left, start + 29, { width: pageWidth });
      doc.y = Math.max(doc.y, start + 29 + descriptionHeight) + 8;
      if (Array.isArray(item.allergens) && item.allergens.length) {
        doc.font('Helvetica').fontSize(8).fillColor('#9a4b12').text(`Allergens: ${safeText(item.allergens.join(', '))}`, doc.page.margins.left, doc.y, { width: pageWidth });
        doc.y += 12;
      }
      doc.moveTo(doc.page.margins.left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).strokeColor('#e2e8f0').lineWidth(0.5).stroke();
      doc.y += 9;
    }
    doc.moveDown(0.3);
  }

  const range = doc.bufferedPageRange();
  for (let index = 0; index < range.count; index += 1) {
    doc.switchToPage(index);
    const footerY = doc.page.height - doc.page.margins.bottom + 18;
    doc.font('Helvetica').fontSize(8).fillColor('#94a3b8').text('Fast Food Menu Directory', doc.page.margins.left, footerY, { width: pageWidth / 2 });
    doc.text(`${index + 1} / ${range.count}`, doc.page.margins.left + pageWidth / 2, footerY, { width: pageWidth / 2, align: 'right' });
  }
  doc.end();
  await new Promise((resolve, reject) => {
    output.on('finish', resolve);
    output.on('error', reject);
    doc.on('error', reject);
  });
  return file;
}

async function main() {
  const restaurants = new Map();
  for (const item of records) {
    const slug = item.restaurantSlug || slugify(item.restaurant || 'restaurant');
    if (!restaurants.has(slug)) restaurants.set(slug, { name: item.restaurant || slug, items: [] });
    restaurants.get(slug).items.push(item);
  }
  for (const [slug, restaurant] of restaurants) {
    const file = await writeMenuPdf(restaurant.name, slug, restaurant.items);
    process.stdout.write(`Generated ${path.relative(root, file)} (${restaurant.items.length} items)
`);
  }
}

main().catch((error) => {
  console.error('Menu PDF generation failed:', error);
  process.exitCode = 1;
});
