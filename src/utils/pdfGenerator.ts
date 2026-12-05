/**
 * Minimal, standards-compliant PDF 1.4 generator for institutional policy charters
 * and manual bank-transfer reference slips. Generates authentic downloadable PDF files
 * client-side with zero fabricated financial figures.
 */

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '\u2019' || char === '\u2018') return "'";
      if (char === '\u2014' || char === '\u2013') return '-';
      if (char === '\u20A6') return 'NGN ';
      if (char === '\u00B7') return ' - ';
      return ' ';
    });
}

function wrapLine(text: string, maxChars: number): string[] {
  if (!text.trim()) return [''];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadInstitutionalPdf(options: {
  filename: string;
  referenceCode: string;
  documentTitle: string;
  subtitle: string;
  paragraphs: string[];
}): void {
  const { filename, referenceCode, documentTitle, subtitle, paragraphs } = options;

  const streamLines: string[] = [];
  // Subtle deep green header rule and institutional identity
  streamLines.push('0.071 0.294 0.208 rg');
  streamLines.push('54 748 487 4 re f');

  streamLines.push('BT');
  streamLines.push('/F2 10 Tf');
  streamLines.push('0.071 0.294 0.208 rg');
  streamLines.push(`54 726 Td (${escapePdfText("AT-TA'LEEM WAQF FOUNDATION")}) Tj`);

  streamLines.push('/F1 9 Tf');
  streamLines.push('0.45 0.45 0.45 rg');
  streamLines.push(`0 -15 Td (${escapePdfText(`Reference: ${referenceCode}  |  ${subtitle}`)}) Tj`);

  streamLines.push('/F2 16 Tf');
  streamLines.push('0.125 0.161 0.137 rg');
  const titleLines = wrapLine(documentTitle, 54);
  let cursorY = 682;
  streamLines.push('ET');

  for (const line of titleLines) {
    streamLines.push('BT');
    streamLines.push('/F2 16 Tf');
    streamLines.push('0.125 0.161 0.137 rg');
    streamLines.push(`54 ${cursorY} Td (${escapePdfText(line)}) Tj`);
    streamLines.push('ET');
    cursorY -= 22;
  }

  // Warm gold divider line
  streamLines.push('0.773 0.631 0.357 RG');
  streamLines.push('0.8 w');
  streamLines.push(`54 ${cursorY + 6} m 541 ${cursorY + 6} l S`);
  cursorY -= 20;

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      cursorY -= 10;
      continue;
    }
    const isHeading = /^[0-9]+\.\s+[A-Z]/.test(paragraph);
    const wrapped = wrapLine(paragraph, isHeading ? 66 : 80);
    for (const line of wrapped) {
      if (cursorY < 84) break;
      streamLines.push('BT');
      streamLines.push(isHeading ? '/F2 11 Tf' : '/F1 10 Tf');
      streamLines.push(isHeading ? '0.071 0.294 0.208 rg' : '0.18 0.21 0.19 rg');
      streamLines.push(`54 ${cursorY} Td (${escapePdfText(line)}) Tj`);
      streamLines.push('ET');
      cursorY -= isHeading ? 16 : 14;
    }
    cursorY -= 4;
  }

  // Footer
  streamLines.push('0.85 0.82 0.75 RG');
  streamLines.push('0.6 w');
  streamLines.push('54 66 m 541 66 l S');
  streamLines.push('BT');
  streamLines.push('/F1 8.5 Tf');
  streamLines.push('0.45 0.45 0.45 rg');
  streamLines.push(
    `54 50 Td (${escapePdfText(
      "At-Ta'leem Waqf Foundation — A lasting endowment for the preservation of knowledge and the service of generations."
    )}) Tj`
  );
  streamLines.push('ET');

  const contentStream = streamLines.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
