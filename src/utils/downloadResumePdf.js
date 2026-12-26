import {
  educationData,
  experienceData,
  profileData,
  projectsData,
} from '../data/portfolioData.js';

// Static résumé PDF kept in /public (built by `npm run generate-resume`).
// Drop your own designed PDF at this name and it is served instead of the generated one.
export const RESUME_PDF_FILE_NAME = profileData.resumeFileName || 'Resume.pdf';
export const RESUME_PDF_PATH = `/${RESUME_PDF_FILE_NAME}`;

// Approximate character widths (in em units) for PDF standard Helvetica fonts
const CHAR_WIDTH_MAP = {
  ' ': 0.278, '!': 0.278, '"': 0.355, '#': 0.556, '$': 0.556, '%': 0.889, '&': 0.667, "'": 0.191,
  '(': 0.333, ')': 0.333, '*': 0.389, '+': 0.584, ',': 0.278, '-': 0.333, '.': 0.278, '/': 0.278,
  ':': 0.278, ';': 0.278, '<': 0.584, '=': 0.584, '>': 0.584, '?': 0.556, '@': 1.015,
  '[': 0.278, '\\': 0.278, ']': 0.278, '^': 0.469, '_': 0.556, '`': 0.333, '{': 0.334, '|': 0.26, '}': 0.334,
  '~': 0.584, '·': 0.278, '•': 0.35, '—': 1.0, '–': 0.556,
  i: 0.222, l: 0.222, I: 0.278, j: 0.222, f: 0.278, t: 0.278, r: 0.333,
  m: 0.833, w: 0.722, M: 0.833, W: 0.944,
};

function sanitizePdfText(input = '') {
  return String(input)
    .replaceAll('\u2014', '-')
    .replaceAll('\u2013', '-')
    .replaceAll('\u2018', "'")
    .replaceAll('\u2019', "'")
    .replaceAll('\u201C', '"')
    .replaceAll('\u201D', '"')
    .replaceAll('\u00B7', ' - ')
    .replaceAll('\u2022', '*')
    .replaceAll('\u00A0', ' ')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfString(text) {
  return sanitizePdfText(text)
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

function estimateWidth(text, fontSize, isBold = false) {
  const clean = sanitizePdfText(text);
  let sum = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (CHAR_WIDTH_MAP[ch] !== undefined) {
      sum += CHAR_WIDTH_MAP[ch];
    } else if (ch >= 'A' && ch <= 'Z') {
      sum += 0.667;
    } else if (ch >= '0' && ch <= '9') {
      sum += 0.556;
    } else {
      sum += 0.52;
    }
  }
  return sum * fontSize * (isBold ? 1.06 : 1);
}

function wrapText(text, maxWidth, fontSize, isBold = false) {
  const words = sanitizePdfText(text).split(/\s+/).filter(Boolean);
  if (!words.length) return [''];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (estimateWidth(candidate, fontSize, isBold) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function rgb(r, g, b) {
  return `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)}`;
}

const RESUME_SKILL_GROUPS = [
  {
    label: 'CMS & E-Commerce',
    items: 'WordPress, Custom Themes, Elementor, Gutenberg, ACF, Custom Post Types, WooCommerce',
  },
  {
    label: 'Backend & Database',
    items: 'PHP 8, WordPress Hooks & Custom Templates, MySQL, REST APIs',
  },
  {
    label: 'Frontend',
    items: 'React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Web Design',
  },
  {
    label: 'Tools & Workflow',
    items: 'Git, GitHub, Vite, npm, WP-CLI, cPanel / Hosting, Technical SEO, Core Web Vitals',
  },
];

export function buildResumePdfBytes() {
  const PAGE_W = 595.28; // A4 width (pt)
  const PAGE_H = 841.89; // A4 height (pt)
  const M = 40;
  const CONTENT_W = PAGE_W - M * 2;

  const cmds = [];
  const annots = [];

  const drawText = (text, x, yTop, size = 9, font = 'F1', color = rgb(15, 23, 42)) => {
    const y = PAGE_H - yTop;
    cmds.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfString(text)}) Tj ET`);
  };

  const drawRightText = (text, rightX, yTop, size = 9, font = 'F1', color = rgb(15, 23, 42)) => {
    const w = estimateWidth(text, size, font === 'F2');
    drawText(text, rightX - w, yTop, size, font, color);
  };

  const drawLine = (x1, yTop1, x2, yTop2, lineWidth = 0.7, color = rgb(203, 213, 225)) => {
    const y1 = PAGE_H - yTop1;
    const y2 = PAGE_H - yTop2;
    cmds.push(`q ${lineWidth} w ${color} RG ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`);
  };

  const drawRect = (x, yTop, w, h, fillColor, strokeColor = null, lineWidth = 0.6) => {
    const y = PAGE_H - yTop - h;
    if (fillColor && strokeColor) {
      cmds.push(`q ${lineWidth} w ${fillColor} rg ${strokeColor} RG ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re B Q`);
    } else if (fillColor) {
      cmds.push(`q ${fillColor} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f Q`);
    } else if (strokeColor) {
      cmds.push(`q ${lineWidth} w ${strokeColor} RG ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S Q`);
    }
  };

  const addLink = (x, yTopBaseline, width, height, url) => {
    if (!url) return;
    const yBottom = PAGE_H - yTopBaseline - 2;
    const yTop = yBottom + height;
    annots.push({
      rect: [x, yBottom, x + width, yTop],
      url,
    });
  };

  const drawSectionHeading = (title, yTop) => {
    drawText(title.toUpperCase(), M, yTop, 8.6, 'F2', rgb(7, 89, 133));
    drawLine(M, yTop + 5, PAGE_W - M, yTop + 5, 0.85, rgb(186, 200, 218));
    return yTop + 20;
  };

  let y = 50;

  // Header
  drawText(profileData.name, M, y + 6, 23, 'F2', rgb(2, 6, 23));
  drawText(profileData.role, M, y + 23, 10.5, 'F2', rgb(3, 105, 161));

  // Right contact stack
  drawRightText(profileData.location, PAGE_W - M, y - 3, 8.3, 'F1', rgb(51, 65, 85));
  const emailText = profileData.email;
  const emailW = estimateWidth(emailText, 8.3, false);
  drawRightText(emailText, PAGE_W - M, y + 10, 8.3, 'F1', rgb(3, 105, 161));
  addLink(PAGE_W - M - emailW, y + 10, emailW, 11, profileData.socials.email);

  const ghLabel = profileData.socials.github.replace('https://', '');
  const liLabel = profileData.socials.linkedin.replace('https://', '');
  const socialsLine = `${ghLabel}  |  ${liLabel}`;
  const socialsW = estimateWidth(socialsLine, 8.1, false);
  drawRightText(socialsLine, PAGE_W - M, y + 23, 8.1, 'F1', rgb(51, 65, 85));
  const ghW = estimateWidth(ghLabel, 8.1, false);
  const liW = estimateWidth(liLabel, 8.1, false);
  addLink(PAGE_W - M - socialsW, y + 23, ghW, 10, profileData.socials.github);
  addLink(PAGE_W - M - liW, y + 23, liW, 10, profileData.socials.linkedin);

  y += 37;
  drawLine(M, y, PAGE_W - M, y, 1.8, rgb(15, 23, 42));
  y += 22;

  // Professional Summary
  y = drawSectionHeading('Professional Summary', y);
  const bioLines = wrapText(profileData.bio, CONTENT_W, 9.2, false);
  bioLines.forEach((line) => {
    drawText(line, M, y, 9.2, 'F1', rgb(51, 65, 85));
    y += 13.5;
  });
  y += 12;

  // Work Experience
  y = drawSectionHeading('Work Experience', y);
  experienceData.forEach((exp) => {
    drawText(exp.role, M, y, 11, 'F2', rgb(2, 6, 23));

    const badgeW = estimateWidth(exp.period, 8, true) + 16;
    drawRect(PAGE_W - M - badgeW, y - 10, badgeW, 14.5, rgb(240, 249, 255), rgb(186, 230, 253), 0.7);
    drawText(exp.period, PAGE_W - M - badgeW + 8, y, 8, 'F2', rgb(7, 89, 133));

    y += 13.5;
    drawText(`${exp.company}  |  ${exp.type}`, M, y, 8.6, 'F1', rgb(71, 85, 105));
    y += 15;

    exp.highlights.forEach((bullet) => {
      const bLines = wrapText(bullet, CONTENT_W - 14, 8.9, false);
      drawText('-', M + 3, y, 9, 'F2', rgb(3, 105, 161));
      bLines.forEach((line) => {
        drawText(line, M + 13, y, 8.9, 'F1', rgb(51, 65, 85));
        y += 12.6;
      });
      y += 2.5;
    });

    y += 3;
    const techPrefix = 'Technologies: ';
    drawText(techPrefix, M, y, 8.4, 'F2', rgb(15, 23, 42));
    drawText(exp.stack.join(', '), M + estimateWidth(techPrefix, 8.4, true) + 3.5, y, 8.4, 'F1', rgb(71, 85, 105));
    y += 22;
  });

  // Technical Skills (2-column grid)
  y = drawSectionHeading('Technical Skills', y);
  const colGap = 18;
  const colW = (CONTENT_W - colGap) / 2;
  for (let i = 0; i < RESUME_SKILL_GROUPS.length; i += 2) {
    const left = RESUME_SKILL_GROUPS[i];
    const right = RESUME_SKILL_GROUPS[i + 1];
    let rowBottom = y;

    const renderSkillCell = (item, x) => {
      if (!item) return y;
      let cy = y;
      drawText(item.label, x, cy, 8.8, 'F2', rgb(15, 23, 42));
      cy += 11.5;
      const lines = wrapText(item.items, colW, 8.4, false);
      lines.forEach((line) => {
        drawText(line, x, cy, 8.4, 'F1', rgb(51, 65, 85));
        cy += 11.2;
      });
      return cy;
    };

    const leftEnd = renderSkillCell(left, M);
    const rightEnd = renderSkillCell(right, M + colW + colGap);
    rowBottom = Math.max(leftEnd, rightEnd);
    y = rowBottom + 7;
  }
  y += 8;

  // Selected Projects
  y = drawSectionHeading('Selected Projects', y);
  projectsData.forEach((project, idx) => {
    const titleStr = project.title;
    drawText(titleStr, M, y, 9.7, 'F2', rgb(2, 6, 23));
    const titleW = estimateWidth(titleStr, 9.7, true);
    drawText(`  (${project.category})`, M + titleW, y, 8.1, 'F1', rgb(100, 116, 139));

    if (project.liveUrl) {
      const label = project.domain || project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
      const lw = estimateWidth(label, 8.2, true);
      drawRightText(label, PAGE_W - M, y, 8.2, 'F2', rgb(3, 105, 161));
      addLink(PAGE_W - M - lw, y, lw, 10, project.liveUrl);
    }

    y += 12.2;
    const descLines = wrapText(project.summary, CONTENT_W, 8.5, false);
    descLines.forEach((line) => {
      drawText(line, M, y, 8.5, 'F1', rgb(51, 65, 85));
      y += 11.4;
    });

    drawText(`Stack: ${project.stack.join('  |  ')}`, M, y, 7.8, 'F1', rgb(100, 116, 139));
    y += 10;

    if (idx < projectsData.length - 1) {
      drawLine(M, y - 3, PAGE_W - M, y - 3, 0.4, rgb(226, 232, 240));
      y += 8;
    } else {
      y += 8;
    }
  });

  // Education (2-column cards)
  y = drawSectionHeading('Education', y);
  const cardGap = 12;
  const cardW = (CONTENT_W - cardGap) / 2;

  const preparedEdu = educationData.map((ed) => ({
    ...ed,
    titleLines: wrapText(ed.title, cardW - 18, 9.1, true),
    modLines: wrapText(`Key Modules: ${ed.coursework.join(', ')}`, cardW - 18, 8, false),
  }));

  const maxEduHeight = Math.max(
    ...preparedEdu.map(
      (ed) => 16 + ed.titleLines.length * 11.5 + 14 + ed.modLines.length * 10.6 + 10
    )
  );

  preparedEdu.forEach((ed, idx) => {
    const cx = M + idx * (cardW + cardGap);
    drawRect(cx, y - 8, cardW, maxEduHeight, rgb(248, 250, 252), rgb(203, 213, 225), 0.7);

    let cy = y + 6;
    drawText(ed.period.toUpperCase(), cx + 9, cy, 7.4, 'F2', rgb(7, 89, 133));
    cy += 12;

    ed.titleLines.forEach((line) => {
      drawText(line, cx + 9, cy, 9.1, 'F2', rgb(2, 6, 23));
      cy += 11.5;
    });

    drawText(ed.institution, cx + 9, cy + 1, 7.9, 'F1', rgb(71, 85, 105));
    cy += 14;

    ed.modLines.forEach((line) => {
      drawText(line, cx + 9, cy, 8, 'F1', rgb(51, 65, 85));
      cy += 10.6;
    });
  });

  // Assemble PDF 1.4 objects
  const streamData = cmds.join('\n');
  const objects = [];

  const pushObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = 1;
  const pagesId = 2;
  const pageId = 3;
  const fontRegularId = 4;
  const fontBoldId = 5;
  const contentId = 6;

  const annotIds = [];
  for (let i = 0; i < annots.length; i++) {
    annotIds.push(7 + i);
  }

  pushObj(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
  pushObj(`<< /Type /Pages /Kids [${pageId} 0 R] /Count 1 >>`);
  const annotsEntry = annotIds.length
    ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(' ')}]`
    : '';
  pushObj(
    `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R${annotsEntry} >>`
  );
  pushObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  pushObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  pushObj(`<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream`);

  annots.forEach((annot) => {
    const r = annot.rect.map((n) => n.toFixed(2)).join(' ');
    const safeUrl = annot.url.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
    pushObj(
      `<< /Type /Annot /Subtype /Link /Rect [${r}] /Border [0 0 0] /A << /S /URI /URI (${safeUrl}) >> >>`
    );
  });

  // Build final binary PDF with exact byte offsets in xref
  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  objects.forEach((body, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function triggerPdfDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadGeneratedResumePdf() {
  const bytes = buildResumePdfBytes();
  triggerPdfDownload(new Blob([bytes], { type: 'application/pdf' }), RESUME_PDF_FILE_NAME);
  return 'generated';
}

/**
 * Downloads the résumé PDF.
 * Prefers the real file at /public/<RESUME_PDF_FILE_NAME> (so a custom PDF can be dropped in),
 * and falls back to the PDF generated from portfolioData when that file is missing.
 * Returns 'static' or 'generated' depending on which source was used.
 */
export async function downloadResumePdf() {
  try {
    const response = await fetch(RESUME_PDF_PATH, { cache: 'no-store' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('pdf')) {
      triggerPdfDownload(await response.blob(), RESUME_PDF_FILE_NAME);
      return 'static';
    }
  } catch {
    // Network or storage error — fall back to the generated PDF below
  }
  return downloadGeneratedResumePdf();
}
