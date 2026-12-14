// Серверная часть: раздаёт собранный фронтенд и проксирует запросы к GigaChat.
// Ключ авторизации хранится только на сервере (переменная окружения GIGACHAT_AUTH_KEY).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');

const PORT = process.env.PORT || 3000;
const AUTH_KEY = process.env.GIGACHAT_AUTH_KEY;
console.log('GIGACHAT_AUTH_KEY задан:', Boolean(AUTH_KEY));
const MODEL = process.env.GIGACHAT_MODEL || 'GigaChat-3-Lightning';
const OAUTH_URL = 'https://ngw.devices.sberbank.ru:9443/api/v2/oauth';
const CHAT_URL = 'https://api.giga.chat/v1/chat/completions';
const BUILD_DIR = path.join(__dirname, '..', 'build');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

// Токен живёт 30 минут: кэшируем и обновляем за минуту до истечения
let cachedToken = null; // { value, expiresAt } — expires_at приходит в миллисекундах

// Запрос токена. Проверка сертификата отключена только для адреса авторизации:
// корневой сертификат Минцифры не установлен в контейнере.
function requestToken() {
  return new Promise((resolve, reject) => {
    const body = new URLSearchParams({ scope: 'GIGACHAT_API_PERS' }).toString();
    const req = https.request(
        OAUTH_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Content-Length': Buffer.byteLength(body),
            Accept: 'application/json',
            RqUID: crypto.randomUUID(),
            Authorization: `Basic ${AUTH_KEY}`,
          },
          rejectUnauthorized: false,
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            if (res.statusCode < 200 || res.statusCode >= 300) {
              return reject(new Error(`OAuth: HTTP ${res.statusCode} ${data}`));
            }
            try {
              resolve(JSON.parse(data));
            } catch (err) {
              reject(err);
            }
          });
        }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function getToken() {
  if (cachedToken && cachedToken.expiresAt - Date.now() > 60_000) {
    return cachedToken.value;
  }
  if (!AUTH_KEY) throw new Error('Не задан GIGACHAT_AUTH_KEY');

  const data = await requestToken();
  cachedToken = { value: data.access_token, expiresAt: data.expires_at };
  return data.access_token;
}

// Запрос к модели. Проверка сертификата отключена, как и для токена:
// сертификаты Минцифры не установлены в контейнере.
function postJson(url, token, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(body),
            Authorization: `Bearer ${token}`,
          },
          rejectUnauthorized: false,
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => resolve({ status: res.statusCode, text: data }));
        }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function recommend(params) {
  const token = await getToken();
  const prompt =
      'Ты эксперт по механической обработке. Ниже параметры фрезерования и уже выбранная СОЖ. ' +
      'Дай короткую рекомендацию (3–4 предложения) на русском языке: почему эта СОЖ подходит, ' +
      'на что обратить внимание при работе и что проверить по паспорту СОЖ. ' +
      `Параметры: ${JSON.stringify(params)}`;

  const { status, text } = await postJson(CHAT_URL, token, {
    model: MODEL,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
  });
  if (status < 200 || status >= 300) throw new Error(`Chat: HTTP ${status} ${text}`);

  const data = JSON.parse(text);
  return data.choices[0].message.content;
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function readBody(req, limit = 10_000) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > limit) {
        reject(new Error('Слишком большой запрос'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(BUILD_DIR, urlPath === '/' ? 'index.html' : urlPath);

  // Не даём выйти за пределы папки build
  if (!filePath.startsWith(BUILD_DIR)) {
    res.writeHead(403);
    return res.end();
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(BUILD_DIR, 'index.html'); // для SPA
  }

  res.writeHead(200, {
    'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/recommend') {
    try {
      const params = JSON.parse(await readBody(req));
      const text = await recommend(params);
      return sendJson(res, 200, { text });
    } catch (err) {
      console.error('recommend failed:', err);
      return sendJson(res, 500, { error: 'Рекомендация ИИ недоступна' });
    }
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStatic(req, res);
  }

  res.writeHead(405);
  res.end();
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`milling-coolant listening on port ${PORT}`);
});