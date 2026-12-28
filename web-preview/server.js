const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const htmlPath = path.join(__dirname, 'index.html');
const v7ApkPath = path.join(__dirname, 'PayDemo-v1.0.0-armeabi-v7a.apk');
const arm64ApkPath = path.join(__dirname, 'PayDemo-v1.0.0-arm64.apk');
const html = fs.readFileSync(htmlPath);

const sendApk = (res, filePath) => {
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('APK not available');
    return;
  }
  const stat = fs.statSync(filePath);
  const filename = path.basename(filePath);
  res.writeHead(200, {
    'Content-Type': 'application/vnd.android.package-archive',
    'Content-Length': stat.size,
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Cache-Control': 'public, max-age=300',
  });
  fs.createReadStream(filePath).pipe(res);
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok');
    return;
  }

  if (
    urlPath === '/apk' ||
    urlPath === '/download/PayDemo-v1.0.0-armeabi-v7a.apk' ||
    urlPath === '/download/PayDemo-v1.0.0-universal.apk'
  ) {
    sendApk(res, v7ApkPath);
    return;
  }

  if (urlPath === '/download/PayDemo-v1.0.0-arm64.apk') {
    sendApk(res, arm64ApkPath);
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  });
  res.end(html);
});

server.listen(port, host, () => {
  console.log(`PayDemo preview listening at http://localhost:${port}`);
});
