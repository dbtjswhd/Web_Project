const today = new Date();
const tomorrow = new Date(today);

tomorrow.setDate(today.getDate() + 1);

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');

const nextYear = tomorrow.getFullYear();
const nextMonth = String(tomorrow.getMonth() + 1).padStart(2, '0');
const nextDay = String(tomorrow.getDate()).padStart(2, '0');

const formattedDate = `🗓️ ${year}-${month}-${day} ~ ${nextYear}-${nextMonth}-${nextDay}`;
const date = `◷ ${month}-${day}`;

document.querySelector('.date-label').textContent = formattedDate;

document.querySelectorAll('.match-time').forEach(element => {
    element.textContent = date;
});