import { generateSchedulePdf } from './PdfService.mjs';
import { randomUUID } from 'crypto';

const inputData = [
    { "name": "Elton", "date": "2025-08-05", "department": "Portaria", "time": "19:00" },
    { "name": "Ricardo", "date": "2025-08-12", "department": "Portaria", "time": "19:00" },
    { "name": "Cristian", "date": "2025-08-19", "department": "Portaria", "time": "19:00" },
    { "name": "Richard", "date": "2025-08-26", "department": "Portaria", "time": "19:00" },

    { "name": "Sidney", "date": "2025-08-06", "department": "Portaria", "time": "19:00" },
    { "name": "Luan Fernandes", "date": "2025-08-13", "department": "Portaria", "time": "19:00" },
    { "name": "Eduardo", "date": "2025-08-20", "department": "Portaria", "time": "19:00" },
    { "name": "Sidney", "date": "2025-08-27", "department": "Portaria", "time": "19:00" },

    { "name": "Eduardo", "date": "2025-08-03", "department": "Portaria", "time": "09:00" },
    { "name": "Elton", "date": "2025-08-17", "department": "Portaria", "time": "09:00" },

    { "name": "Luan Fernandes", "date": "2025-08-03", "department": "Portaria", "time": "15:00" },
    { "name": "*DIA DOS PAIS*", "date": "2025-08-10", "department": "Portaria", "time": "15:00" },
    { "name": "Eduardo", "date": "2025-08-17", "department": "Portaria", "time": "15:00" },
    { "name": "Ricardo", "date": "2025-08-24", "department": "Portaria", "time": "15:00" },
    { "name": "Richard", "date": "2025-08-31", "department": "Portaria", "time": "15:00" },

    { "name": "Cristian", "date": "2025-08-03", "department": "Portaria", "time": "17:00" },
    { "name": "Richard", "date": "2025-08-10", "department": "Portaria", "time": "17:00" },
    { "name": "Ricardo", "date": "2025-08-17", "department": "Portaria", "time": "17:00" },
    { "name": "Elton", "date": "2025-08-24", "department": "Portaria", "time": "17:00" },
    { "name": "Eduardo", "date": "2025-08-31", "department": "Portaria", "time": "17:00" },

    { "name": "Theodoro", "date": "2025-08-01", "department": "Limpeza", "time": "20:00" },
    { "name": "Eduardo", "date": "2025-08-01", "department": "Limpeza", "time": "20:00" },
    { "name": "Lelly", "date": "2025-08-01", "department": "Limpeza", "time": "20:00" },
    { "name": "Fabiana", "date": "2025-08-01", "department": "Limpeza", "time": "20:00" },
    { "name": "Mada", "date": "2025-08-01", "department": "Limpeza", "time": "20:00" },

    { "name": "Vinicius", "date": "2025-08-08", "department": "Limpeza", "time": "20:00" },
    { "name": "Theodoro", "date": "2025-08-08", "department": "Limpeza", "time": "20:00" },
    { "name": "Joelma", "date": "2025-08-08", "department": "Limpeza", "time": "20:00" },
    { "name": "Katia", "date": "2025-08-08", "department": "Limpeza", "time": "20:00" },
    { "name": "Roberta", "date": "2025-08-08", "department": "Limpeza", "time": "20:00" },

    { "name": "Cristian", "date": "2025-08-16", "department": "Limpeza", "time": "20:00" },
    { "name": "Luan Fernandes", "date": "2025-08-16", "department": "Limpeza", "time": "20:00" },
    { "name": "Renata", "date": "2025-08-16", "department": "Limpeza", "time": "20:00" },
    { "name": "Dani", "date": "2025-08-16", "department": "Limpeza", "time": "20:00" },
    { "name": "Debora", "date": "2025-08-16", "department": "Limpeza", "time": "20:00" },

    { "name": "Harb", "date": "2025-08-22", "department": "Limpeza", "time": "20:00" },
    { "name": "Henrique", "date": "2025-08-22", "department": "Limpeza", "time": "20:00" },
    { "name": "Joelma", "date": "2025-08-22", "department": "Limpeza", "time": "20:00" },
    { "name": "Roberta", "date": "2025-08-22", "department": "Limpeza", "time": "20:00" },
    { "name": "Najela", "date": "2025-08-22", "department": "Limpeza", "time": "20:00" },

    { "name": "Theodoro", "date": "2025-08-29", "department": "Limpeza", "time": "20:00" },
    { "name": "Luan Fernandes", "date": "2025-08-29", "department": "Limpeza", "time": "20:00" },
    { "name": "Vera", "date": "2025-08-29", "department": "Limpeza", "time": "20:00" },
    { "name": "Mada", "date": "2025-08-29", "department": "Limpeza", "time": "20:00" },
    { "name": "Katia", "date": "2025-08-29", "department": "Limpeza", "time": "20:00" },

    { "name": "Renata", "date": "2025-08-05", "department": "Oferta", "time": "21:00" },
    { "name": "Eduardo", "date": "2025-08-05", "department": "Oferta", "time": "21:00" },
    { "name": "Katia", "date": "2025-08-12", "department": "Oferta", "time": "21:00" },
    { "name": "Cristian", "date": "2025-08-12", "department": "Oferta", "time": "21:00" },
    { "name": "Juliana", "date": "2025-08-19", "department": "Oferta", "time": "21:00" },
    { "name": "Elton", "date": "2025-08-19", "department": "Oferta", "time": "21:00" },
    { "name": "Joelma", "date": "2025-08-26", "department": "Oferta", "time": "21:00" },
    { "name": "Sidney", "date": "2025-08-26", "department": "Oferta", "time": "21:00" },

    { "name": "Vera", "date": "2025-08-06", "department": "Oferta", "time": "20:45" },
    { "name": "Sidney", "date": "2025-08-06", "department": "Oferta", "time": "20:45" },
    { "name": "Ricardo", "date": "2025-08-13", "department": "Oferta", "time": "20:45" },
    { "name": "Fabiana", "date": "2025-08-13", "department": "Oferta", "time": "20:45" },
    { "name": "Juliana", "date": "2025-08-20", "department": "Oferta", "time": "20:45" },
    { "name": "Cristian", "date": "2025-08-20", "department": "Oferta", "time": "20:45" },
    { "name": "Luan Fernandes", "date": "2025-08-27", "department": "Oferta", "time": "20:45" },
    { "name": "Katia", "date": "2025-08-27", "department": "Oferta", "time": "20:45" },

    { "name": "Cristian", "date": "2025-08-03", "department": "Oferta", "time": "10:45" },
    { "name": "Roberta", "date": "2025-08-03", "department": "Oferta", "time": "10:45" },
    { "name": "Joelma", "date": "2025-08-17", "department": "Oferta", "time": "10:45" },
    { "name": "Juliana", "date": "2025-08-17", "department": "Oferta", "time": "10:45" },

    { "name": "Joelma", "date": "2025-08-03", "department": "Oferta", "time": "19:45" },
    { "name": "Luan Fernandes", "date": "2025-08-03", "department": "Oferta", "time": "19:45" },
    { "name": "Ricardo", "date": "2025-08-10", "department": "Oferta", "time": "19:45" },
    { "name": "Juliana", "date": "2025-08-10", "department": "Oferta", "time": "19:45" },
    { "name": "Richard", "date": "2025-08-17", "department": "Oferta", "time": "19:45" },
    { "name": "Vera", "date": "2025-08-17", "department": "Oferta", "time": "19:45" },
    { "name": "Eduardo", "date": "2025-08-24", "department": "Oferta", "time": "19:45" },
    { "name": "Mada", "date": "2025-08-24", "department": "Oferta", "time": "19:45" },
    { "name": "Cristian", "date": "2025-08-31", "department": "Oferta", "time": "19:45" },
    { "name": "Joelma", "date": "2025-08-31", "department": "Oferta", "time": "19:45" },

    { "name": "Juliana", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },
    { "name": "Katia", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },
    { "name": "Vera", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },
    { "name": "Najela", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },
    { "name": "Sula", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },
    { "name": "Joelma", "date": "2025-08-03", "department": "Cozinha", "time": "16:00" },

    { "name": "Nilza", "date": "2025-08-05", "department": "Cozinha", "time": "19:00" },
    { "name": "Cris", "date": "2025-08-05", "department": "Cozinha", "time": "19:00" },
    { "name": "Joelma", "date": "2025-08-05", "department": "Cozinha", "time": "19:00" },
    { "name": "Cinthia", "date": "2025-08-05", "department": "Cozinha", "time": "19:00" },
    { "name": "Juliana", "date": "2025-08-05", "department": "Cozinha", "time": "19:00" },

    { "name": "Juliana", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Renata", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Roberta", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Vera", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Nilza", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Katia", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Joelma", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Vilma", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },
    { "name": "Mada", "date": "2025-08-10", "department": "Cozinha", "time": "16:00" },

    { "name": "Fabiana", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },
    { "name": "Maria Luiza", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },
    { "name": "Mada", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },
    { "name": "Sula", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },
    { "name": "Katia", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },
    { "name": "Joelma", "date": "2025-08-12", "department": "Cozinha", "time": "19:00" },

    { "name": "Juliana", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Renata", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Vilma", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Joelma", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Taila", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Roberta", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Rayane", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },
    { "name": "Lucimar", "date": "2025-08-17", "department": "Cozinha", "time": "16:00" },

    { "name": "Rayane", "date": "2025-08-19", "department": "Cozinha", "time": "19:00" },
    { "name": "Najela", "date": "2025-08-19", "department": "Cozinha", "time": "19:00" },
    { "name": "Roberta", "date": "2025-08-19", "department": "Cozinha", "time": "19:00" },
    { "name": "Cinthia", "date": "2025-08-19", "department": "Cozinha", "time": "19:00" },
    { "name": "Vera", "date": "2025-08-19", "department": "Cozinha", "time": "19:00" },

    { "name": "Juliana", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Renata", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Katia", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Maria Luiza", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Vera", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Mada", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Najela", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Joelma", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Lucimar", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },
    { "name": "Roberta", "date": "2025-08-24", "department": "Cozinha", "time": "16:00" },

    { "name": "Taila", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },
    { "name": "Roberta", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },
    { "name": "Lucimar", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },
    { "name": "Joelma", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },
    { "name": "Vilma", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },
    { "name": "Katia", "date": "2025-08-26", "department": "Cozinha", "time": "19:00" },

    { "name": "Katia", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Kelly", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Vera", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Fabiana", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Vilma", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Roberta", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Najela", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" },
    { "name": "Nilza", "date": "2025-08-31", "department": "Cozinha", "time": "16:00" }
];

// 1. Simula os campos esperados pelo sistema
const schedule112 = inputData.map(schedule => {
    const date = new Date(`${schedule.date}T${schedule.time}:00Z`);
    const createdAt = new Date(date.getTime()); // ou uma data mais recente se preferir
    return {
        _id: randomUUID(), // ou outro método para gerar ID
        name: schedule.name,
        department: schedule.department,
        date: schedule.date,
        time: date.toISOString(),
        createdAt: createdAt.toISOString(),
        active: true,
    };
});

// 2. Ajusta o horário (soma 3 horas)
const fetchedSchedules = schedule112.map(schedule => {
    const createdAt = new Date(schedule.createdAt);
    const adjustedDate = new Date(createdAt.getTime() + 3 * 60 * 60 * 1000);
    return {
        ...schedule,
        createdAt: adjustedDate.toISOString()
    };
});

// 3. Filtra escalas ativas
const activeSchedules = fetchedSchedules.filter((schedule) => schedule.active !== false);
if (!activeSchedules || activeSchedules.length === 0) {
    throw new Error("Nenhuma escala ativa encontrada para o período.");
}

// 4. Agrupa usuários e formata
const usersBySchedule = {};
activeSchedules.forEach(schedule => {
    const userId = schedule._id.toString();
    if (!usersBySchedule[userId]) {
        usersBySchedule[userId] = { name: schedule.name, schedules: [] };
    }

    const dateObj = new Date(schedule.date);
    const dateStr = dateObj.toISOString().split('T')[0];
    const timeStr = schedule.time.slice(11, 16); // 'HH:MM'

    usersBySchedule[userId].schedules.push({
        department: schedule.department,
        time: timeStr,
        date: dateStr,
    });
});

// 5. Formata para gerar PDF
const schedulePresenter = {
    format: (usersBySchedule) => {
        const departmentGroups = {};

        Object.values(usersBySchedule).forEach(user => {
            user.schedules.forEach(sch => {
                const { department, date, time } = sch;
                const formattedSchedule = `${user.name} - ${formatDate(date)} - ${time}`;

                if (!departmentGroups[department]) {
                    departmentGroups[department] = { department, schedules: [] };
                }
                departmentGroups[department].schedules.push(formattedSchedule);
            });
        });

        return Object.values(departmentGroups);
    }
};

// Função auxiliar para formatar data YYYY-MM-DD -> DD/MM/YYYY
function formatDate(isoDate) {
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
}

// 6. Gera o PDF
(async () => {
    try {
        const formattedSchedules = schedulePresenter.format(usersBySchedule);
        const pdfPath = await generateSchedulePdf(formattedSchedules);
        console.log(`PDF gerado com sucesso em: ${pdfPath}`);
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
    }
})();
