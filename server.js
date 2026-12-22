// سيرفر "سلّتي" — يحتاج Node.js 18 أو أحدث، بدون أي مكتبات
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const RATE = Number(process.env.RATE) || 1550; // سعر التحويل للدينار

// ضع هنا القراءة التلقائية إذا حصلت على مصدر مسموح لبيانات السلة.
// أرجع مجموع السلة كرقم، أو null حتى يكتب الزبون المجموع يدوياً.
async function readCart(link) {
  return null;
}

const toIQD = n => Math.ceil(n * RATE / 250 - 1e-9) * 250;

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type + '; charset=utf-8' });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/') {
      return send(res, 200, fs.readFileSync(path.join(__dirname, 'public', 'index.html')), 'text/html');
    }
    if (url.pathname === '/api/cart') {
      let total = await readCart(url.searchParams.get('link') || '');
      const auto = total !== null;
      if (!auto) total = Number(url.searchParams.get('total'));
      if (!Number.isFinite(total) || total <= 0) return send(res, 400, { error: 'اكتب مجموع السلة' });
      return send(res, 200, { iqd: toIQD(total), auto });
    }
    send(res, 404, { error: 'غير موجود' });
  } catch (e) {
    console.error(e);
    send(res, 500, { error: 'صار خطأ، حاول مرة ثانية' });
  }
}).listen(PORT, () => console.log('http://localhost:' + PORT));
