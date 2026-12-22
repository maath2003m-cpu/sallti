// Cloudflare Pages (advanced mode) — NC_store
// الأسعار موجودة هنا في الخادم ولا تُرسل إلا لمن سجّل الدخول.
const NAMES = ["بطارية آيفون XMAX", "بطارية آيفون 12 / 12PRO", "شاشة آيفون 12PRO (HD+)", "شاشة آيفون 13PRO (HD+)", "بخاخ 530", "عصارة سيليكون E8000 كبير", "عصارة سيليكون E8000 صغير", "بطارية آيفون 14PRO MAX (SUPER)", "بطارية آيفون XG (SUPER)", "بطارية آيفون 15PRO (SAMURAI)", "بطارية آيفون 12PRO MAX (SAMURAI)", "بطارية آيفون 13PRO (SAMURAI)", "بطارية آيفون 15PRO MAX (SAMURAI)", "بطارية آيفون 6G (SAMURAI)", "بطارية آيفون 6S (SAMURAI)", "بطارية آيفون XG (SAMURAI)", "بطارية آيفون XS (SAMURAI)", "فلات شحن آيفون 11G (SEC)", "فلات شحن آيفون 12PRO MAX (SEC)", "فلات شحن آيفون 13G (SEC)", "فلات شحن آيفون 13PRO MAX (SEC)", "فلات شحن آيفون", "فلات شحن آيفون 15PRO MAX (SEC)", "فلات شحن آيفون 14PRO MAX (SEC)", "فلات شحن آيفون 16PRO MAX (SEC)", "فلات شحن آيفون 7P (SEC)", "فلات شحن آيفون 8P (SEC)", "فلات شحن آيفون X (SEC)", "فلات شحن آيفون XR (SEC)", "فلات شحن آيفون XS (SEC)", "شاشة سامسونج A025 / A037 / A035 / A042 / A04E", "شاشة سامسونج A04 / A04S", "شاشة سامسونج A05 وكالة", "شاشة سامسونج A05S", "شاشة سامسونج A06 وكالة", "شاشة سامسونج A10 وكالة", "شاشة سامسونج A10S", "شاشة سامسونج A12 / A022 / A127 / M12 / A04S", "شاشة سامسونج A13 / A13S / A23 4G / M36 / M23", "شاشة سامسونج A145 P 4G وكالة", "شاشة سامسونج A145 F 5G وكالة", "شاشة سامسونج A15 W/F INC", "شاشة سامسونج A16 4G W/F INC", "شاشة سامسونج A20S وكالة", "شاشة سامسونج A21S وكالة", "شاشة سامسونج A30 / A50 INC", "شاشة سامسونج A30S W/F INC", "شاشة سامسونج A31 W/F INC", "شاشة سامسونج A51 W/F INC", "شاشة هواوي Y9 PRIME 2019 (H-FIX)", "شاشة هونر Y9S (H-FIX)", "شاشة انفنكس SMART 10 / SMART 10 PLUS / SPARK", "شاشة انفنكس HOT 30 / NOTE 30 / SPARK 10 PRO", "شاشة هواوي Y9 PRIME 2019 (GOLD)", "شاشة هونر Y9S (GOLD)", "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS", "شاشة انفنكس NOTE 30 PRO / CAMON 20", "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (1)", "شاشة انفنكس NOTE 40 PRO / NOTE 40 PRO PLUS (2)", "شاشة انفنكس SMART 7 / SMART 7 PLUS", "شاشة انفنكس SMART 8 / SMART 8 HD / SPARK", "شاشة انفنكس SMART 9 / SMART 9 HD / HOT 50", "شاشة آيفون 11G (HD+)", "شاشة آيفون 11G ORG", "شاشة آيفون 11PRO AMOLED", "شاشة آيفون 11PRO MAX AMOLED", "شاشة آيفون 11PRO MAX INC", "شاشة آيفون 12PRO MAX (HD+)", "شاشة آيفون 13G AMOLED", "شاشة آيفون 13PRO MAX OLED SOFT", "شاشة آيفون 13PRO MAX (HD+)", "شاشة آيفون 13G (HD+ SZONE)", "شاشة آيفون 15PRO MAX SOFT OLED", "شاشة آيفون 15PRO MAX (HD+)", "شاشة آيفون 16PRO MAX SOFT OLED", "شاشة آيفون 16PRO MAX (HD+) SZ", "شاشة آيفون 7P (FULL HD)", "شاشة آيفون 8P (FULL HD)", "شاشة آيفون XG INC", "شاشة آيفون XS AMOLED", "شاشة آيفون XMAX AMOLED", "شاشة آيفون XMAX (HD) SZ", "شاشة آيفون 14PRO MAX SOFT OLED", "شاشة انفنكس HOT 30 PLAY / ITEL P40 PLUS (2)", "شاشة انفنكس NOTE 10 / NOTE 11S / NOTE 11P", "شاشة آيفون 14PRO MAX INC S-ZONE", "شاشة آيفون XR INC S-ZONE", "شاشة آيفون XS INC S-ZONE", "فلات سماعة آيفون 11G", "فلات سماعة آيفون 11PRO MAX", "فلات سماعة آيفون 12PRO MAX", "فلات سماعة آيفون 13PRO MAX", "فلات سنسر آيفون 14PRO MAX", "فلات سنسر آيفون 15PRO MAX", "فلات سماعة آيفون 8P", "فلات سماعة آيفون XG", "فلات سماعة آيفون XR", "فلات سماعة آيفون XS", "شاشة سامسونج A11", "شاشة آيفون 12PRO MAX SOFT OLED", "شاصي آيفون 14PRO MAX تصنيع", "بطارية آيفون 8P Z", "بطارية آيفون 13PRO MAX Z", "بطارية آيفون 13G Z", "بطارية آيفون 13PRO Z", "شاشة LCD آيباد 10 / 10.2 / 8 / 9 Z", "شاشة LCD هواوي باد X9 / X8 PRO 11.5 Z", "شاشة LCD هواوي باد X8 10.1 Z", "غطاء خلفي آيفون 15PRO MAX Z", "غطاء خلفي آيفون 11G Z", "غطاء خلفي آيفون 12PRO Z", "غطاء خلفي آيفون 12PRO MAX Z", "شاشة LCD هواوي X8A / 90 LITE / X50I Z", "شاشة LCD هواوي X6A / X5 PLUS Z", "شاشة LCD هواوي 50 LITE 4G Z", "شاشة LCD هواوي 8X / Y8S Z", "شاشة LCD هواوي X7A Z", "بطارية آيفون 11PRO MAX", "شاشة انفنكس HOT 50PRO / SPARK 30 PRO / IT", "شاشة آيباد 7 / 8 / 9 وكالة", "بطارية آيفون 11G", "شاشة آيفون 12 / 12PRO ITRUCOLOR HD", "فلات سماعة آيفون 12 / 12PRO", "بطارية آيفون XMAX MONSTER", "تاتش آيباد 7 أسود ORG", "تاج آيباد 7 أسود وكالة", "بطارية سامسونج S22 ULTRA HICAP", "بطارية سامسونج S23 ULTRA HICAP", "جرس آيفون 12PRO MAX", "شاشة هونر X5 2023 وكالة", "شاشة هونر X5B وكالة", "شاشة هونر X5C / X5 PLUS وكالة", "شاشة هونر X5D وكالة", "شاشة هونر X6 2022 وكالة", "شاشة هونر X6B وكالة", "شاشة هونر X6C وكالة", "شاشة هونر X6D وكالة", "شاشة هونر X7 2022 وكالة", "شاشة هونر X7A وكالة", "شاشة هونر X7B وكالة", "شاشة هونر X7C وكالة", "شاشة هونر X7D وكالة", "شاشة هونر X8 2022 RUBBER+HD وكالة", "شاشة هونر X8A 2023 +HD وكالة", "شاشة انفنكس HOT 50PRO INC / SPARK 30 PRO", "شاشة انفنكس HOT 11S / CAMON 19 NEO / CA", "شاشة آيفون 11G (FULL HD) HCG", "شاشة هونر Y9 2019 NEW BRAND", "شاشة آيفون 12 / 12PRO KIN POTA", "شاشة آيفون 13G KIN POTA", "شاشة هونر X9 2022 (FULL HD) KIN BOOTA", "شاشة ريلمي C71 وكالة", "جرس آيفون XG ORG", "غطاء خلفي آيفون 13PRO Z", "غطاء خلفي آيفون 13PRO MAX Z", "غطاء خلفي آيفون 14PRO MAX Z", "تاج آيباد Z 10", "شاشة LCD آيفون 11PRO Z", "شاشة LCD ريلمي 8I / 9I / OPPO A96 Z", "شاشة LCD ريلمي G65 / 12X 5G Z", "شاشة LCD ريلمي C55 / C67 / 11 5G Z", "شاشة LCD ريلمي C21 2021 / C20 / C11 2021 / NARZO 50I", "شاشة LCD سامسونج A325F / A32 4G W/F Z", "شاشة LCD انفنكس NOTE 7 / HOT 9 Z", "شاشة LCD انفنكس HOT 10L / SPARK 7 Z", "شاشة LCD انفنكس HOT 8 Z", "شاشة LCD انفنكس SMART 6 Z", "شاشة LCD انفنكس HOT 10 Z", "شاشة LCD انفنكس SMART 6 HD / HOT 12 Z"];
const PRICES = [14000, 15000, 22000, 25000, 5000, 5000, 4000, 19000, 17000, 23000, 22000, 19000, 24000, 9000, 9000, 15000, 15000, 10000, 18000, 13000, 18000, 22000, 18000, 22000, 18000, 6000, 6000, 7000, 7000, 7000, 13000, 13000, 14000, 14000, 14000, 13000, 13000, 12000, 13000, 13000, 13000, 16000, 16000, 14000, 15000, 15000, 15000, 15000, 16000, 14000, 14000, 14000, 14000, 18000, 18000, 14000, 15000, 45000, 18000, 13000, 13000, 14000, 19000, 30000, 39000, 47000, 22000, 23000, 50000, 66000, 30000, 23000, 68000, 34000, 135000, 55000, 16000, 16000, 18000, 36000, 48000, 22000, 70000, 16000, 17000, 28000, 18000, 20000, 9000, 10000, 10000, 8000, 15000, 8000, 8000, 9000, 8000, 9000, 13000, 67000, 33000, 6000, 15000, 12000, 15000, 70000, 50000, 35000, 18000, 5000, 8000, 8000, 14000, 13000, 15000, 12000, 18000, 21000, 19000, 70000, 15000, 22000, 10000, 16000, 18000, 18000, 22000, 22000, 10000, 13000, 14000, 15000, 15000, 14000, 14000, 15000, 16000, 14000, 14000, 15000, 15000, 15000, 15000, 15000, 16000, 15000, 26000, 15000, 22000, 22000, 19000, 15000, 8000, 10000, 10000, 10000, 15000, 22000, 13000, 13000, 13000, 12000, 32000, 12000, 12000, 10000, 12000, 12000, 12000];

// الحساب الرئيسي (يُنشأ تلقائياً عند أول دخول صحيح)
const MAIN_PHONE = "07822025579", MAIN_PIN = "20033", MAIN_NAME = "NC_store";
const CATK = ["si","bi","fl","fs","ip","ss","sh","sn","so","bs","bc","ch","tl"];
async function getCat(env) {
  let e = {}, x = [];
  try { const r = await env.DB.get("cat"); if (r) { const j = JSON.parse(r); e = j.e || {}; x = j.x || []; } } catch (_) {}
  const list = NAMES.map((n, i) => ({ n: (e[i] && e[i].n) || n, c: (e[i] && e[i].c) || "", p: e[i] && Number.isFinite(e[i].p) ? e[i].p : PRICES[i], h: !!(e[i] && e[i].h) }));
  x.forEach(o => list.push({ n: o.n, c: o.c, p: o.p, h: !!o.h }));
  return { e, x, list };
}
async function sess(env, adm) {
  const { list } = await getCat(env);
  return { prices: list.map(o => o.p), items: list.map(o => (o.h && !adm) ? { n: "", c: "", h: true } : { n: o.n, c: o.c, h: o.h }) };
}
const enc = new TextEncoder();
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const fmt = n => Number(n || 0).toLocaleString("en-US") + " د.ع";
const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);
const normPhone = x => { let n = String(x ?? "").replace(/\D/g, ""); if (n.startsWith("964")) n = "0" + n.slice(3); else if (n.length === 10 && n[0] === "7") n = "0" + n; return n; };

async function hashPin(pin, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" }, key, 256);
  return hex(bits);
}
async function tg(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text })
    });
    return r.ok;
  } catch (e) { return false; }
}
async function newSession(env, phone) {
  const token = rnd(32);
  await env.DB.put("s:" + token, phone, { expirationTtl: 60 * 60 * 24 * 30 });
  return token;
}
const profile = u => ({ adm: u.phone === MAIN_PHONE, nm: u.name, ph: u.phone, ct: u.city || "", loc: u.loc || "", lm: u.lm || "" });
async function auth(request, env) {
  const h = request.headers.get("Authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!/^[0-9a-f]{64}$/.test(tok)) return null;
  const phone = await env.DB.get("s:" + tok);
  if (!phone) return null;
  const raw = await env.DB.get("u:" + phone);
  return raw ? { phone, user: JSON.parse(raw) } : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (!env.DB) return json({ error: "الخادم غير مهيّأ (قاعدة البيانات غير مربوطة)" }, 500);
    const route = url.pathname.slice(5);
    try {
      if (route === "me" && request.method === "GET") {
        const a = await auth(request, env);
        if (!a) return json({ error: "انتهت الجلسة" }, 401);
        return json({ profile: profile(a.user), ...(await sess(env, a.phone === MAIN_PHONE)) });
      }
      if (route === "catalog" && request.method === "GET") return json({ items: (await sess(env, false)).items });
      if (request.method !== "POST") return json({ error: "غير مسموح" }, 405);
      const b = await request.json().catch(() => ({}));

      if (route === "register") {
        const name = clean(b.name, 60), phone = normPhone(b.phone), pin = String(b.pin ?? "");
        const city = clean(b.city, 40), loc = clean(b.loc, 300), lm = clean(b.lm, 120);
        if (!/^[\u0600-\u06FFA-Za-z][\u0600-\u06FFA-Za-z .'-]{1,59}$/.test(name)) return json({ error: "اكتب اسمك بالعربي أو بالإنكليزي (حروف فقط)" }, 400);
        if (!/^07\d{9}$/.test(phone)) return json({ error: "رقم الهاتف غير صحيح" }, 400);
        if (phone === MAIN_PHONE) return json({ error: "هذا الرقم محجوز، سجّل الدخول بدل إنشاء حساب" }, 400);
        if (pin.length < 4 || pin.length > 16 || /[\u0000-\u001F\u007F]/.test(pin)) return json({ error: "كلمة السر من 4 إلى 16 حرفاً أو رمزاً" }, 400);
        if (!city) return json({ error: "اختر المحافظة" }, 400);
        if (!/^https?:\/\//.test(loc)) return json({ error: "رابط الموقع غير صحيح" }, 400);
        if (await env.DB.get("u:" + phone)) return json({ error: "هذا الرقم مسجّل مسبقاً، استخدم تبويب «دخول»" }, 409);
        const salt = rnd(16);
        const user = { name, phone, city, loc, lm, salt, hash: await hashPin(pin, salt), created: Date.now() };
        await env.DB.put("u:" + phone, JSON.stringify(user));
        const token = await newSession(env, phone);
        await tg(env, `👤 عميل جديد\nالاسم: ${name}\nالهاتف: ${phone}\nالمحافظة: ${city}\nالموقع: ${loc}`);
        return json({ token, profile: profile(user), ...(await sess(env, user.phone === MAIN_PHONE)) });
      }

      if (route === "login") {
        const phone = normPhone(b.phone), pin = String(b.pin ?? "");
        if (!/^07\d{9}$/.test(phone) || pin.length < 4 || pin.length > 16) return json({ error: "الرقم أو كلمة السر غير صحيحة" }, 401);
        const fk = "f:" + phone;
        const fails = parseInt((await env.DB.get(fk)) || "0", 10);
        if (fails >= 5) return json({ error: "محاولات كثيرة خاطئة، حاول بعد 15 دقيقة" }, 429);
        const raw = await env.DB.get("u:" + phone);
        let ok = false, user = null;
        if (!raw && phone === MAIN_PHONE && pin === MAIN_PIN) {
          const salt = rnd(16);
          user = { name: MAIN_NAME, phone, city: "", loc: "", lm: "", salt, hash: await hashPin(pin, salt), created: Date.now(), main: true };
          await env.DB.put("u:" + phone, JSON.stringify(user));
          ok = true;
        } else if (raw) { user = JSON.parse(raw); ok = (await hashPin(pin, user.salt)) === user.hash; }
        if (!ok) {
          await env.DB.put(fk, String(fails + 1), { expirationTtl: 900 });
          return json({ error: "الرقم أو الرقم السري غير صحيح" }, 401);
        }
        await env.DB.delete(fk);
        const token = await newSession(env, phone);
        return json({ token, profile: profile(user), ...(await sess(env, user.phone === MAIN_PHONE)) });
      }

      if (route === "adm_save") {
        const a = await auth(request, env);
        if (!a || a.phone !== MAIN_PHONE) return json({ error: "غير مسموح" }, 403);
        const n = clean(b.n, 120).replace(/[<>&"'`]/g, ""), c = String(b.c || ""), p = Math.round(Number(b.p)), h = !!b.h;
        if (n.length < 2) return json({ error: "اكتب اسم المنتج" }, 400);
        if (!CATK.includes(c)) return json({ error: "اختر القسم" }, 400);
        if (!Number.isFinite(p) || p < 0 || p > 100000000) return json({ error: "السعر غير صحيح" }, 400);
        const { e, x } = await getCat(env);
        const id = b.id === null || b.id === undefined ? -1 : Number(b.id), o = { n, c, p, h };
        if (id < 0) { if (x.length >= 500) return json({ error: "وصلت للحد الأقصى للمنتجات المضافة" }, 400); x.push(o); }
        else if (id < NAMES.length) e[id] = o;
        else if (id - NAMES.length < x.length) x[id - NAMES.length] = o;
        else return json({ error: "منتج غير موجود" }, 400);
        await env.DB.put("cat", JSON.stringify({ e, x }));
        return json({ profile: profile(a.user), ...(await sess(env, true)) });
      }

      if (route === "order") {
        const a = await auth(request, env);
        if (!a) return json({ error: "انتهت الجلسة، سجّل الدخول من جديد" }, 401);
        const items = Array.isArray(b.items) ? b.items.slice(0, 80) : [];
        const L = (await getCat(env)).list;
        const lines = []; let total = 0;
        for (const it of items) {
          const id = Number(it.id), q = Math.floor(Number(it.q));
          if (!Number.isInteger(id) || id < 0 || id >= L.length || L[id].h || !(q >= 1 && q <= 99)) return json({ error: "بيانات الطلب غير صحيحة" }, 400);
          total += L[id].p * q;
          lines.push(`• ${L[id].n} × ${q} = ${fmt(L[id].p * q)}`);
        }
        if (!lines.length) return json({ error: "السلة فارغة" }, 400);
        const city = clean(b.city, 40), loc = clean(b.loc, 300), lm = clean(b.lm, 120);
        if (!city || !/^https?:\/\//.test(loc)) return json({ error: "اختر المحافظة وأرسل موقعك" }, 400);
        const u = a.user; u.city = city; u.loc = loc; u.lm = lm;
        await env.DB.put("u:" + a.phone, JSON.stringify(u));
        const no = String(10000 + Math.floor(Math.random() * 90000));
        await env.DB.put("o:" + Date.now() + "-" + no, JSON.stringify({ no, phone: a.phone, name: u.name, city, loc, lm, items, total, at: new Date().toISOString() }));
        const sent = await tg(env,
`🛒 طلب جديد #${no}

👤 ${u.name}
📞 ${a.phone}
📍 ${city}
🗺️ ${loc}${lm ? "\n🔖 " + lm : ""}

${lines.join("\n")}

💰 المجموع: ${fmt(total)}
💵 الدفع عند الاستلام`);
        return json({ no, total, tg: sent });
      }
      return json({ error: "غير موجود" }, 404);
    } catch (e) {
      return json({ error: "خطأ في الخادم" }, 500);
    }
  }
};
