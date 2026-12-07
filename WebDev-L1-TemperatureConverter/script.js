const input = document.getElementById('tempInput');
const error = document.getElementById('error');
const results = document.getElementById('results');

// Convert any unit to Celsius first, then to all units
function toCelsius(val, unit) {
  if (unit === 'C') return val;
  if (unit === 'F') return (val - 32) * 5 / 9;
  if (unit === 'K') return val - 273.15;
}

function convert() {
  error.textContent = '';
  results.innerHTML = '';

  const raw = input.value.trim();
  if (raw === '' || isNaN(Number(raw))) {
    error.textContent = 'Please enter a valid numeric value.';
    return;
  }

  const val = Number(raw);
  const unit = document.querySelector('input[name="unit"]:checked').value;
  const celsius = toCelsius(val, unit);

  if (celsius < -273.15) {
    results.innerHTML = `<div class="alert">⚠️ Below absolute zero (−273.15 °C). This temperature cannot exist.</div>`;
    return;
  }

  const conversions = [
    { label: 'Celsius',    value: celsius,          symbol: '°C' },
    { label: 'Fahrenheit', value: celsius * 9/5 + 32, symbol: '°F' },
    { label: 'Kelvin',     value: celsius + 273.15,  symbol: 'K'  },
  ];

  conversions.forEach(({ label, value, symbol }) => {
    results.innerHTML += `
      <div class="result-row">
        <span class="unit">${label}</span>
        <span class="value">${value.toFixed(2)} ${symbol}</span>
      </div>`;
  });
}

document.getElementById('convertBtn').addEventListener('click', convert);
input.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); });
