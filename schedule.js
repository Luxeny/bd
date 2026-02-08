const day = "Понедельник";
const group = "ПИ-241";

const schedule = [
  { lesson: 1, time: "09:45–11:20", subject: "Прикладная статистика (л)", room: "2130б",
     teacher: "доц. Новосельцева М.А." },
  { lesson: 2, time: "11:45–13:20", subject: "Прикладная статистика (лаб)", room: "2130б",
     teacher: "доц. Новосельцева М.А." },
  { lesson: 3, time: "13:30–15:05", subject: "Базы данных (лаб)", room: "2139", teacher: "асс. Лось М.А." },
  { lesson: 4, time: "15:30–17:05", subject: "Основы военной подготовки (пр)", room: "5204",
     teacher: "работодатель Коростелев Ю.А., доц. Кайзер Ф.Ю." }
];

document.getElementById("dayLabel").textContent = day;
document.getElementById("groupLabel").textContent = group;

const tbody = document.getElementById("scheduleBody");

for (const item of schedule) {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td class="num">${item.lesson}</td>
    <td class="time">${item.time}</td>
    <td class="subject">${item.subject}</td>
    <td class="room">${item.room}</td>
    <td class="teacher">${item.teacher}</td>
  `;

  tbody.appendChild(tr);
}
