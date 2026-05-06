const monthYearElement = document.getElementById('month-year');
const datesElement = document.getElementById('calendar-dates');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentDate = new Date();

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Set month/year header
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    monthYearElement.textContent = `${monthNames[month]} ${year}`;

    // Get first day of the month and number of days
    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    // Clear previous dates
    // 🛡️ Sentinel: Replace innerHTML with textContent to prevent DOM-based XSS
    // and comply with require-trusted-types-for 'script' CSP
    datesElement.textContent = '';

    // Add empty slots for days before the first day of the month
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('empty');
        datesElement.appendChild(emptyDiv);
    }

    // Add days of the month
    const today = new Date();
    for (let i = 1; i <= lastDay; i++) {
        const dateDiv = document.createElement('div');
        dateDiv.textContent = i;

        // Highlight today
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dateDiv.classList.add('today');
        }

        datesElement.appendChild(dateDiv);
    }
}

// Event listeners for navigation
prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Initial render
renderCalendar();
