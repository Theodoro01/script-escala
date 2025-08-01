import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateSchedulePdf(departmentGroups) {

  // Definir margens manualmente
  const margins = { top: 30 * 2.54, bottom: 30 * 2.54, left: 20 * 2.54, right: 20 * 2.54 }; // Em pontos (mm * 2.54)

  const currentDate = new Date();
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const month = monthNames[currentDate.getMonth()];
  const year = currentDate.getFullYear();
  const outputPath = path.join(__dirname, `Escala_de_Obreiros_${month}_${year}.pdf`);

  // Criar o documento PDF
  const doc = new PDFDocument({
    size: 'A4',
    margins,
    info: { Title: `Escala de Obreiros - ${month} ${year}` }
  });
  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Configurar a marca d'água
  const imagePath = path.join(__dirname, 'watermark.png');
  const hasWatermark = fs.existsSync(imagePath);

  // Função para adicionar marca d'água
  function addWatermark() {
    if (hasWatermark) {
      doc.opacity(0.2);
      const watermarkWidth = 100;
      const watermarkHeight = 50;
      const xPos = doc.page.width - watermarkWidth - margins.right;
      const yPos = doc.page.height - watermarkHeight - margins.bottom;
      doc.image(imagePath, xPos, yPos, { width: watermarkWidth, height: watermarkHeight });
      doc.opacity(1);
    }
  }

  // Adicionar marca d'água na primeira página
  addWatermark();

  // Título na primeira página
  doc.fontSize(30).fillColor('#d72828').text('Escala de Obreiros', { align: 'center' });
  doc.moveDown(1);

  // Função para obter o dia da semana
  const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  function getWeekday(dateString) {
    try {
      const [day, month, year] = dateString.split('/'); // Formato DD/MM/YYYY
      // Create date at local midnight in São Paulo (UTC-3)
      const date = new Date(Date.UTC(year, month - 1, day, 3, 0, 0)); // UTC + 3 hours = local midnight
      const weekdayIndex = date.getUTCDay(); // Use UTC day to avoid local timezone shift
      const weekday = days[weekdayIndex];
      return weekday;
    } catch (e) {
      console.error(`Erro ao parsear dateString: ${dateString}`, e);
      return 'Desconhecido'; // Fallback
    }
  }

  // Função para formatar o horário
  function formatTime(timeString) {
    try {
      const [hours, minutes] = timeString.trim().split(':').map(Number);
      const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      return formattedTime;
    } catch (e) {
      console.error(`Erro ao formatar timeString: ${timeString}`, e);
      return timeString.trim(); // Fallback
    }
  }

  // Configurações da tabela
  const colWidths = [150, 100, 120, 80]; // Nome, Data, Dia da Semana, Horário
  const tableWidth = colWidths.reduce((a, b) => a + b, 0);
  const rowHeight = 20;
  const maxY = doc.page.height - margins.bottom;

  // Função para desenhar a tabela
  function drawTable(group, startY) {
    const tableLeft = (doc.page.width - tableWidth) / 2; // Centralizar tabela
    let y = startY;

    // Título do departamento
    doc.fontSize(20).fillColor('#d72828').text(group.department, { align: 'center', underline: true });
    y = doc.y + 10;

    // Cabeçalho da tabela
    doc.fontSize(12).fillColor('#ffffff');
    doc.rect(tableLeft, y, tableWidth, rowHeight).fill('#d72828');
    let x = tableLeft;
    ['Nome', 'Data', 'Dia da Semana', 'Horário'].forEach((header, i) => {
      doc.text(header, x + 5, y + 5, { width: colWidths[i] - 10, align: 'center' });
      x += colWidths[i];
    });
    y += rowHeight;

    // Ordenar por data
    group.schedules.sort((a, b) => {
      const dateA = a.split(' - ')[1]; // e.g., "01/05/2025"
      const dateB = b.split(' - ')[1];
      const [dayA, monthA, yearA] = dateA.split('/');
      const [dayB, monthB, yearB] = dateB.split('/');
      const parsedDateA = new Date(`${yearA}-${monthA}-${dayA}`);
      const parsedDateB = new Date(`${yearB}-${monthB}-${dayB}`);
      return parsedDateA - parsedDateB;
    });

    // Linhas da tabela
    doc.fontSize(10).fillColor('#000000');
    if (group.schedules && group.schedules.length > 0) {
      group.schedules.forEach((schedule, rowIndex) => {
        // Verificar se há espaço na página
        if (y + rowHeight > maxY) {
          doc.addPage();
          addWatermark();
          y = margins.top;
        }

        // Parsear a string do schedule (e.g., "Aninha - 01/05/2025 - 08:02")
        const [name, date, time] = schedule.split(' - ').map(item => item.trim());
        const weekday = getWeekday(date);

        // Cor de fundo alternada
        const fillColor = rowIndex % 2 === 0 ? '#ffe6e6' : '#ffffff';
        doc.rect(tableLeft, y, tableWidth, rowHeight).fill(fillColor);
        doc.fillColor('#000000');

        // Dados da linha
        x = tableLeft;
        [name, date, weekday, formatTime(time)].forEach((text, i) => {
          doc.text(text || 'Sem dados', x + 5, y + 5, { width: colWidths[i] - 10, align: 'center' });
          x += colWidths[i];
        });

        // Bordas da linha
        doc.rect(tableLeft, y, tableWidth, rowHeight).stroke('#d72828');
        y += rowHeight;
      });
    } else {
      if (y + rowHeight > maxY) {
        doc.addPage();
        addWatermark();
        y = margins.top;
      }
      doc.rect(tableLeft, y, tableWidth, rowHeight).fill('#ffffff');
      doc.fillColor('#000000');
      doc.text('Sem dados disponíveis', tableLeft + 5, y + 5, { width: tableWidth - 10, align: 'center' });
      doc.rect(tableLeft, y, tableWidth, rowHeight).stroke('#d72828');
      y += rowHeight;
    }

    // Bordas externas da tabela
    doc.rect(tableLeft, startY + 40, tableWidth, y - (startY + 40)).stroke('#d72828');
    return y; // Retornar a posição Y final
  }

  // Desenhar tabelas para cada departamento
  let currentY = doc.y;
  departmentGroups.forEach((group, index) => {
    if (index > 0) {
      doc.addPage();
      addWatermark();
      currentY = margins.top;
    }
    currentY = drawTable(group, currentY);
  });

  // Finalizar o PDF
  doc.end();

  return new Promise((resolve, reject) => {
    stream.on('finish', () => {
      resolve(outputPath);
    });
    stream.on('error', (error) => {
      console.error(`Erro ao gerar PDF: ${error.message}`); // Debug: Log error
      reject(error);
    });
  });
}