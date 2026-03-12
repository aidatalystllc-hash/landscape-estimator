import type { EstimateResult, ContactInfo, PropertyDetails, ServiceSelection } from '@/lib/pricing/types';
import { COMPANY } from '@/data/company';

function formatCurrency(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export async function exportEstimatePDF(
  result: EstimateResult,
  contact: ContactInfo,
  propertyDetails: PropertyDetails,
  selectedServices: ServiceSelection[]
): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const margin = 18;
  let y = margin;

  // Header bar
  doc.setFillColor(35, 48, 61); // charcoal
  doc.rect(0, 0, pageW, 28, 'F');

  // Company name
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(COMPANY.name, margin, 13);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`${COMPANY.phone}  |  ${COMPANY.email}`, margin, 20);

  y = 38;
  doc.setTextColor(35, 48, 61);

  // Title
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.text('LANDSCAPING ESTIMATE', margin, y);
  y += 8;

  // Date
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`, margin, y);
  y += 10;

  // Customer info box
  doc.setDrawColor(220, 220, 220);
  doc.setFillColor(248, 249, 250);
  doc.roundedRect(margin, y, pageW - margin * 2, 24, 2, 2, 'FD');
  doc.setTextColor(35, 48, 61);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Prepared For:', margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(contact.name, margin + 4, y + 12);
  doc.text(contact.address || '', margin + 4, y + 18);
  doc.text(`${contact.email}  |  ${contact.phone}`, pageW / 2, y + 12);
  y += 32;

  // Price summary
  doc.setFillColor(107, 175, 69); // brand green
  doc.roundedRect(margin, y, pageW - margin * 2, 26, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Estimate Range', margin + 4, y + 8);

  const colW = (pageW - margin * 2 - 8) / 3;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Low', margin + 4, y + 15);
  doc.text('Expected', margin + 4 + colW, y + 15);
  doc.text('High', margin + 4 + colW * 2, y + 15);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(formatCurrency(result.total.low), margin + 4, y + 22);
  doc.text(formatCurrency(result.total.expected), margin + 4 + colW, y + 22);
  doc.text(formatCurrency(result.total.high), margin + 4 + colW * 2, y + 22);

  if (result.periodLabel) {
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(result.periodLabel, pageW - margin - 4, y + 22, { align: 'right' });
  }

  y += 34;

  // Line items
  doc.setTextColor(35, 48, 61);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Service Breakdown', margin, y);
  y += 6;

  doc.setFillColor(240, 241, 243);
  doc.rect(margin, y, pageW - margin * 2, 6, 'F');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('Service', margin + 2, y + 4);
  doc.text('Expected', pageW - margin - 30, y + 4);
  y += 8;

  for (const item of result.lineItems) {
    if (y > 250) {
      doc.addPage();
      y = margin;
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(35, 48, 61);
    doc.text(item.name, margin + 2, y);
    doc.text(formatCurrency(item.priceRange.expected), pageW - margin - 30, y);
    if (item.frequency && item.frequency !== 'once') {
      doc.setTextColor(120, 120, 120);
      doc.text(`(${item.frequency})`, pageW - margin - 2, y, { align: 'right' });
    }
    y += 5;

    if (item.description) {
      doc.setTextColor(140, 140, 140);
      doc.setFontSize(7);
      doc.text(item.description, margin + 4, y);
      y += 4;
    }
  }

  // Travel
  if (result.travelCharge > 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(35, 48, 61);
    doc.text('Travel surcharge', margin + 2, y);
    doc.text(formatCurrency(result.travelCharge), pageW - margin - 30, y);
    y += 5;
  }

  // Total line
  doc.setDrawColor(107, 175, 69);
  doc.line(margin, y, pageW - margin, y);
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(35, 48, 61);
  doc.text('Total (Expected)', margin + 2, y);
  doc.text(formatCurrency(result.total.expected), pageW - margin - 30, y);
  y += 12;

  // Assumptions
  if (result.assumptions.length > 0) {
    if (y > 230) { doc.addPage(); y = margin; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('Key Assumptions', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(80, 80, 80);
    const unique = Array.from(new Set(result.assumptions)).slice(0, 12);
    for (const a of unique) {
      if (y > 265) { doc.addPage(); y = margin; }
      doc.text(`• ${a}`, margin + 2, y);
      y += 4.5;
    }
    y += 4;
  }

  // Disclaimer
  if (y > 240) { doc.addPage(); y = margin; }
  doc.setFillColor(255, 243, 205);
  const disclaimerLines = doc.splitTextToSize(COMPANY.estimateDisclaimer, pageW - margin * 2 - 8);
  const disclaimerH = disclaimerLines.length * 4 + 8;
  doc.roundedRect(margin, y, pageW - margin * 2, disclaimerH, 2, 2, 'F');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7);
  doc.setTextColor(120, 80, 0);
  doc.text(disclaimerLines, margin + 4, y + 5);
  y += disclaimerH + 4;

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 8;
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, footerY - 2, pageW - margin, footerY - 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(150, 150, 150);
  doc.text(
    `${COMPANY.name}  |  ${COMPANY.license}  |  ${COMPANY.phone}`,
    pageW / 2,
    footerY + 2,
    { align: 'center' }
  );

  doc.save(`greenline-estimate-${contact.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
}

export async function exportQuotePDF(quote: import('@/lib/pricing/types').Quote): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const margin = 18;
  let y = margin;

  // Header
  doc.setFillColor(35, 48, 61);
  doc.rect(0, 0, pageW, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(COMPANY.name, margin, 13);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`${COMPANY.phone}  |  ${COMPANY.email}`, margin, 20);

  y = 38;
  doc.setTextColor(35, 48, 61);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('PROPOSAL', margin, y);
  y += 7;

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Quote #${quote.id}  |  Date: ${new Date(quote.createdAt).toLocaleDateString()}  |  Valid Until: ${quote.validUntil || 'TBD'}`, margin, y);
  y += 10;

  // Customer
  doc.setFillColor(248, 249, 250);
  doc.setDrawColor(220, 220, 220);
  doc.roundedRect(margin, y, pageW - margin * 2, 22, 2, 2, 'FD');
  doc.setTextColor(35, 48, 61);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Prepared For:', margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(quote.customerName, margin + 4, y + 12);
  doc.text(quote.customerAddress, margin + 4, y + 18);
  y += 28;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(35, 48, 61);
  doc.text(quote.title, margin, y);
  y += 8;

  // Line items header
  doc.setFillColor(240, 241, 243);
  doc.rect(margin, y, pageW - margin * 2, 6, 'F');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('Description', margin + 2, y + 4);
  doc.text('Qty', pageW - margin - 50, y + 4);
  doc.text('Unit', pageW - margin - 38, y + 4);
  doc.text('Amount', pageW - margin - 20, y + 4);
  y += 8;

  for (const item of quote.lineItems) {
    if (y > 255) { doc.addPage(); y = margin; }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(35, 48, 61);
    const descLines = doc.splitTextToSize(item.description, pageW - margin * 2 - 60);
    doc.text(descLines, margin + 2, y);
    doc.text(String(item.quantity), pageW - margin - 50, y);
    doc.text(item.unit, pageW - margin - 38, y);
    doc.text(formatCurrency(item.quantity * item.unitPrice), pageW - margin - 2, y, { align: 'right' });
    y += descLines.length * 4 + 2;
  }

  y += 4;
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, y, pageW - margin, y);
  y += 5;

  const totals = [
    ['Subtotal', formatCurrency(quote.subtotal)],
    ...(quote.travelCharge > 0 ? [['Travel Charge', formatCurrency(quote.travelCharge)]] : []),
    ...(quote.contingencyAmount > 0 ? [[`Contingency (${quote.contingencyPct}%)`, formatCurrency(quote.contingencyAmount)]] : []),
    ...(quote.taxAmount > 0 ? [[`Tax (${quote.taxRate}%)`, formatCurrency(quote.taxAmount)]] : []),
  ];

  for (const [label, val] of totals) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(String(label), pageW - margin - 55, y);
    doc.text(String(val), pageW - margin - 2, y, { align: 'right' });
    y += 5;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setFillColor(107, 175, 69);
  doc.roundedRect(pageW - margin - 60, y - 3, 58, 9, 1, 1, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text('TOTAL', pageW - margin - 55, y + 3);
  doc.text(formatCurrency(quote.grandTotal), pageW - margin - 2, y + 3, { align: 'right' });
  y += 14;

  if (quote.notes) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(35, 48, 61);
    doc.text('Notes:', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(80, 80, 80);
    const noteLines = doc.splitTextToSize(quote.notes, pageW - margin * 2);
    doc.text(noteLines, margin, y);
    y += noteLines.length * 4 + 6;
  }

  if (quote.terms) {
    if (y > 245) { doc.addPage(); y = margin; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(35, 48, 61);
    doc.text('Terms:', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(80, 80, 80);
    const termLines = doc.splitTextToSize(quote.terms, pageW - margin * 2);
    doc.text(termLines, margin, y);
  }

  const footerY = doc.internal.pageSize.getHeight() - 8;
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, footerY - 2, pageW - margin, footerY - 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(150, 150, 150);
  doc.text(
    `${COMPANY.name}  |  ${COMPANY.license}  |  ${COMPANY.phone}`,
    pageW / 2,
    footerY + 2,
    { align: 'center' }
  );

  doc.save(`greenline-quote-${quote.id}.pdf`);
}
