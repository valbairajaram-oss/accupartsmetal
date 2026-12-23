'use client';

import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export interface PdfResult {
  blob: Blob;
  file: File;
  download: () => void;
}

/**
 * Converts any DOM element into a clean, high-resolution A4 PDF.
 */
export async function generatePdfFromElement(
  element: HTMLElement,
  filename: string
): Promise<PdfResult> {
  const cleanFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    windowWidth: 800,
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfPageHeight = pdf.internal.pageSize.getHeight();
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
  heightLeft -= pdfPageHeight;

  while (heightLeft > 5) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfPageHeight;
  }

  const blob = pdf.output('blob');
  const file = new File([blob], cleanFilename, { type: 'application/pdf' });

  const download = () => {
    pdf.save(cleanFilename);
  };

  return { blob, file, download };
}
