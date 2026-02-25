const API = 'https://date.nager.at/api/v3';

const countrySelect = document.getElementById('countrySelect');
const yearSelect = document.getElementById('yearSelect');
const message = document.getElementById('message');
const results = document.getElementById('results');

const currentYear = new Date().getFullYear();
for (let y = currentYear + 1; y >= currentYear - 5; y--) {
    const option = document.createElement('option');
    option.value = y;
    option.textContent = y;
    if (y === currentYear) option.selected = true;
    yearSelect.appendChild(option);
}

fetch(`${API}/AvailableCountries`)
    .then(res => res.json())
    .then(countries => {
        countrySelect.innerHTML = '';
        countries.sort((a, b) => a.name.localeCompare(b.name));
        countries.forEach(c => {
            const option = document.createElement('option');
            option.value = c.countryCode;
            option.textContent = c.name;
            countrySelect.appendChild(option);
        });
    });

function search() {
    const country = countrySelect.value;
    const year = yearSelect.value;

    results.innerHTML = '';
    message.textContent = 'Loading...';

    fetch(`${API}/PublicHolidays/${year}/${country}`)
        .then(res => res.json())
        .then(holidays => {
            if (holidays.length === 0) {
                message.textContent = 'No holidays found.';
                return;
            }

            message.textContent = '';

            holidays.forEach(h => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
          <div class="date">📅 ${h.date}</div>
          <div class="name">${h.name}</div>
          <div class="local">${h.localName}</div>
        `;
                results.appendChild(card);
            });
        })
        .catch(() => {
            message.textContent = 'Error. Try again.';
        });
}
