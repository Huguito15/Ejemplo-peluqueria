const monthDisplay = document.getElementById('monthDisplay');
const calendarGrid = document.getElementById('calendarGrid');
const timeSlots = document.getElementById('timeSlots');
const confirmBtn = document.getElementById('confirmBtn');

let currentMonth = 0; // 0 es el mes actual

const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function loadCalendar() {
    const now = new Date();
    const month = now.getMonth() + currentMonth;
    const year = now.getFullYear();
    
    const displayDate = new Date(year, month);
    monthDisplay.innerText = `${meses[displayDate.getMonth()]} ${displayDate.getFullYear()}`;
    
    calendarGrid.innerHTML = '';
    
    // Generar 31 días de ejemplo
    for (let i = 1; i <= 30; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        dayDiv.innerText = i;
        
        // Simular algunos días llenos
        if (i % 7 === 0) {
            dayDiv.classList.add('full');
            dayDiv.innerHTML += ' <span>Lleno</span>';
        } else {
            dayDiv.onclick = () => selectDay(dayDiv);
        }
        
        calendarGrid.appendChild(dayDiv);
    }
}

function selectDay(element) {
    document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
    element.classList.add('selected');
    
    // Mostrar horas disponibles
    timeSlots.innerHTML = `
        <button class="slot" onclick="selectSlot(this)">10:00</button>
        <button class="slot" onclick="selectSlot(this)">12:00</button>
        <button class="slot" onclick="selectSlot(this)">17:30</button>
    `;
}

function selectSlot(element) {
    document.querySelectorAll('.slot').forEach(s => s.style.background = 'transparent');
    element.style.background = '#d4af37';
    element.style.color = 'black';
    confirmBtn.disabled = false;
    confirmBtn.classList.add('active');
}

document.getElementById('nextMonth').onclick = () => { currentMonth++; loadCalendar(); };
document.getElementById('prevMonth').onclick = () => { currentMonth--; loadCalendar(); };

confirmBtn.onclick = () => alert("¡Cita reservada con éxito! (Simulado)");

loadCalendar();