const API_BASE = 'https://api.weatherapi.com/v1/current.json';

const MESSAGES = {
  1002: 'Chave de API inválida.',
  1006: 'Cidade não encontrada.',
  2006: 'Chave de API inválida.',
  2007: 'Limite de consultas atingido.',
};

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: { code: 405, message: 'Método não permitido.' } });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return response.status(500).json({
      error: { code: 500, message: 'WEATHER_API_KEY não configurada no ambiente.' },
    });
  }

  const city = String(request.query.city ?? '').trim().slice(0, 120);
  if (!city) {
    return response.status(400).json({ error: { code: 1003, message: 'Informe uma cidade.' } });
  }

  const url = new URL(API_BASE);
  url.searchParams.set('key', apiKey);
  url.searchParams.set('q', city);
  url.searchParams.set('aqi', 'no');
  url.searchParams.set('lang', 'pt');

  try {
    const upstream = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const data = await upstream.json();

    if (!upstream.ok || data.error) {
      const code = data?.error?.code ?? upstream.status;
      return response
        .status(upstream.ok ? 400 : upstream.status)
        .json({ error: { code, message: MESSAGES[code] ?? data?.error?.message ?? 'Falha ao consultar o clima.' } });
    }

    response.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response.status(200).json(toPayload(data));
  } catch (error) {
    const timeout = error.name === 'TimeoutError' || error.name === 'AbortError';
    return response.status(timeout ? 504 : 502).json({
      error: { code: timeout ? 504 : 502, message: 'Serviço de clima indisponível no momento.' },
    });
  }
}

/** Normaliza a resposta da WeatherAPI para um contrato estável. */
function toPayload({ location, current }) {
  return {
    city:      location.name,
    region:    location.region,
    country:   location.country,
    temp:      Math.round(current.temp_c),
    feelsLike: Math.round(current.feelslike_c),
    condition: current.condition.text,
    icon:      normalizeIcon(current.condition.icon),
    humidity:  current.humidity,
    wind:      Math.round(current.wind_kph),
    updatedAt: current.last_updated_epoch,
  };
}

function normalizeIcon(icon) {
  if (!icon) return '';
  return icon.startsWith('//') ? `https:${icon}` : icon;
}