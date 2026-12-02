
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({
      error: 'Método não permitido.'
    });
  }

  const imagePath = req.query.path;

  // Aceita somente ícones oficiais da WeatherAPI.
  const validPath =
    /^\/weather\/64x64\/(day|night)\/\d+\.png$/;

  if (
    typeof imagePath !== 'string' ||
    !validPath.test(imagePath)
  ) {
    return res.status(400).json({
      error: 'Caminho de imagem inválido.'
    });
  }

  const imageUrl =
    `https://cdn.weatherapi.com${imagePath}`;

  try {
    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      8000
    );

    let response;

    try {
      response = await fetch(imageUrl, {
        method: 'GET',
        signal: controller.signal,
        redirect: 'error',
        headers: {
          Accept: 'image/png'
        }
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      return res.status(502).json({
        error: 'Não foi possível obter o ícone climático.'
      });
    }

    const contentType =
      response.headers.get('content-type') || '';

    if (!contentType.toLowerCase().startsWith('image/png')) {
      return res.status(502).json({
        error: 'Formato de imagem inválido.'
      });
    }

    const contentLength = Number(
      response.headers.get('content-length') || 0
    );

    const MAX_SIZE = 512 * 1024;

    if (contentLength > MAX_SIZE) {
      return res.status(413).json({
        error: 'Imagem excede o tamanho permitido.'
      });
    }

    const imageBuffer = Buffer.from(
      await response.arrayBuffer()
    );

    if (
      imageBuffer.length === 0 ||
      imageBuffer.length > MAX_SIZE
    ) {
      return res.status(502).json({
        error: 'Imagem inválida ou muito grande.'
      });
    }

    // Verifica a assinatura PNG.
    const pngSignature = Buffer.from([
      0x89, 0x50, 0x4E, 0x47,
      0x0D, 0x0A, 0x1A, 0x0A
    ]);

    if (
      !imageBuffer.subarray(0, 8).equals(pngSignature)
    ) {
      return res.status(502).json({
        error: 'Conteúdo recebido não é um PNG válido.'
      });
    }

    res.setHeader('Content-Type', 'image/png');

    res.setHeader(
      'Cache-Control',
      'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000, stale-if-error=86400'
    );

    res.setHeader('X-Content-Type-Options', 'nosniff');

    return res.status(200).send(imageBuffer);

  } catch (error) {
    console.error('[Weather Icon Proxy]', error);

    return res.status(
      error.name === 'AbortError' ? 504 : 502
    ).json({
      error: error.name === 'AbortError'
        ? 'Tempo limite ao buscar o ícone.'
        : 'Falha ao carregar o ícone climático.'
    });
  }
}
