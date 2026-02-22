import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun } from 'docx';

export function exportChat(messages: any[], sessionTitle: string) {
  const content = messages.map(m => 
    `[${m.role.toUpperCase()}]\n${m.content}\n\n`
  ).join('');
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sessionTitle}-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportChatToPDF(messages: any[], sessionTitle: string) {
  const pdf = new jsPDF();
  let yPosition = 20;
  const pageHeight = pdf.internal.pageSize.height;
  const margin = 20;
  const lineHeight = 7;
  
  pdf.setFontSize(16);
  pdf.text(sessionTitle, margin, yPosition);
  yPosition += 15;
  
  messages.forEach(msg => {
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    
    if (yPosition > pageHeight - 30) {
      pdf.addPage();
      yPosition = 20;
    }
    
    pdf.text(`[${msg.role.toUpperCase()}]`, margin, yPosition);
    yPosition += lineHeight;
    
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    
    const lines = pdf.splitTextToSize(msg.content, 170);
    lines.forEach((line: string) => {
      if (yPosition > pageHeight - 20) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
    
    yPosition += 5;
  });
  
  pdf.save(`${sessionTitle}-${Date.now()}.pdf`);
}

export async function exportChatToWord(messages: any[], sessionTitle: string) {
  const paragraphs = [];
  
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: sessionTitle,
          bold: true,
          size: 32
        })
      ],
      spacing: { after: 400 }
    })
  );
  
  messages.forEach(msg => {
    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `[${msg.role.toUpperCase()}]`,
            bold: true,
            size: 24
          })
        ],
        spacing: { after: 200 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: msg.content,
            size: 22
          })
        ],
        spacing: { after: 400 }
      })
    );
  });
  
  const doc = new Document({
    sections: [{ children: paragraphs }]
  });
  
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sessionTitle}-${Date.now()}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
