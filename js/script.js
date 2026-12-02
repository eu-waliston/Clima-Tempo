const ENDPOINT = '/api/weather';
const DEFAULT_CITY = 'São Paulo';
const STORAGE_KEY = 'clima-tempo:last-city';

const els = {
  form: document.querySelector('#search-form'),
  input: document.querySelector('#city'),
  geo: document.querySelector('#geo'),
  card: document.querySelector('#card'),
  content: document.querySelector('#content'),
  message: document.querySelector('#message'),
  icon: document.querySelector('#icon'),
  cityTitle: document.querySelector('#city-title'),
  temp: document.querySelector('#temp'),
  status: document.querySelector('#status'),
  feels: document.querySelector('#feels'),
  humidity: document.querySelector('#humidity'),
  wind: document.querySelector('#wind'),
  updated: document.querySelector('#updated'),
};

const ERROR_MESSAGES = {
  1002: 'Chave de API inválida ou ausente.',
  1003: 'Informe uma cidade para buscar.',
  1006: 'Cidade não encontrada. Verifique o nome e tente novamente.',
  2006: 'Chave de API inválida ou ausente.',
  2007: 'Limite de consultas da API atingido. Tente novamente mais tarde.',
};

const timeFormatter = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });

let controller = null;
let requestId = 0;

/* ───────────── Estados da UI ───────────── */

function showLoading() {
  els.card.setAttribute('aria-busy', 'true');
  els.content.hidden = true;
  els.message.hidden = false;
  els.message.dataset.state = 'loading';
  els.message.textContent = 'Carregando…';
}

function showError(message) {
  els.card.setAttribute('aria-busy', 'false');
  els.content.hidden = true;
  els.message.hidden = false;
  els.message.dataset.state = 'error';
  els.message.textContent = message;
}

/* ───────────── Renderização ───────────── */
/*
function render(data) {
  // A API do SEU backend já devolve data.icon e data.condition como strings
  if (data.icon) {
    els.icon.src = data.icon;
    els.icon.alt = `Condição atual: ${data.condition}`;
    els.icon.style.display = 'block';
  } else {
    els.icon.style.display = 'none';
  }

  els.cityTitle.textContent = [data.city, data.country].filter(Boolean).join(', ');
  els.temp.textContent = `${data.temp}°C`;
  els.status.textContent = data.condition; // Aqui é uma string, não um objeto!
  els.feels.textContent = `${data.feelsLike}°C`;
  els.humidity.textContent = `${data.humidity}%`;
  els.wind.textContent = `${data.wind} km/h`;

  els.updated.textContent = data.updatedAt
    ? `Atualizado às ${timeFormatter.format(new Date(data.updatedAt * 1000))}`
    : '';

  els.card.setAttribute('aria-busy', 'false');
  els.message.hidden = true;
  els.content.hidden = false;
}
*/


function render(data) {
  const current = data.current;
  const location = data.location;
  const condition = current.condition;

  // Ícone da WeatherAPI
  if (condition?.icon) {
    els.icon.src = condition.icon.startsWith('//')
      ? `https:${condition.icon}`
      : condition.icon;

    els.icon.alt = `Condição atual: ${condition.text}`;
    els.icon.style.display = 'block';
  } else {
    els.icon.style.display = 'none';
  }

  // Informações da localização
  els.cityTitle.textContent = [
    location.name,
    location.country
  ].filter(Boolean).join(', ');

  // Informações climáticas
  els.temp.textContent = `${current.temp_c}°C`;
  els.status.textContent = condition.text;
  els.feels.textContent = `${current.feelslike_c}°C`;
  els.humidity.textContent = `${current.humidity}%`;
  els.wind.textContent = `${current.wind_kph} km/h`;

  // Última atualização
  els.updated.textContent = current.last_updated_epoch
    ? `Atualizado às ${timeFormatter.format(
        new Date(current.last_updated_epoch * 1000)
      )}`
    : '';

  els.card.setAttribute('aria-busy', 'false');
  els.message.hidden = true;
  els.content.hidden = false;
}

/* ───────────── Requisição ───────────── */

async function loadWeather(query) {
  const id = ++requestId;

  controller?.abort();
  controller = new AbortController();

  showLoading();

  try {
    const url = new URL(ENDPOINT, location.origin);
    url.searchParams.set('city', query);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (response.status === 404) {
      throw new Error('Servidor da API indisponível. Rode com "vercel dev" ou faça o deploy na Vercel.');
    }

    const data = await response.json().catch(() => null);
    if (id !== requestId) return;

    if (!response.ok) {
      const code = data?.error?.code;
      throw new Error(ERROR_MESSAGES[code] ?? data?.error?.message ?? 'Não foi possível obter o clima agora.');
    }

    render(data);
    persistCity(query);
  } catch (error) {
    if (error.name === 'AbortError' || id !== requestId) return;
    showError(error.message);
  }
}

/* ───────────── Geolocalização ───────────── */

function useGeolocation() {
  if (!('geolocation' in navigator)) {
    return showError('Geolocalização não é suportada neste navegador.');
  }

  showLoading();

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      loadWeather(`${coords.latitude.toFixed(4)},${coords.longitude.toFixed(4)}`);
    },
    (error) => {
      showError(
        error.code === error.PERMISSION_DENIED
          ? 'Permissão de localização negada.'
          : 'Não foi possível obter sua localização.'
      );
    },
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 300_000 }
  );
}

/* ───────────── Persistência ───────────── */

function persistCity(city) {
  try { localStorage.setItem(STORAGE_KEY, city); } catch { /* modo privado */ }
}

function readSavedCity() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

/* ───────────── Eventos + init ───────────── */

els.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = els.input.value.trim();
  if (query) loadWeather(query);
});

els.geo.addEventListener('click', useGeolocation);

const initialCity = readSavedCity() ?? DEFAULT_CITY;
els.input.value = initialCity;
loadWeather(initialCity);