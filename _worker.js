// Qitaa Pages Function: imports data exposed by a public SHEIN share page.
// It does not defeat authentication, CAPTCHA, bot checks, or private-cart controls.
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':'*'}});
const USD_IQD=1550;
const USD_PER_UNIT={USD:1,SAR:1/3.75,BHD:1/0.376,AED:1/3.6725,KWD:1/0.306,QAR:1/3.64,OMR:1/0.3845,EUR:1.08,GBP:1.27};
const first=(o,keys)=>{for(const k of keys){const v=o?.[k];if(v!==undefined&&v!==null&&v!=='')return v;}return undefined};
function currencyCode(o,raw){let c=first(o,['priceCurrency','currency','currency_code','currencyCode']);if(c)return String(c).toUpperCase();const s=String(raw??'');if(/﷼|ر\.س|SAR/i.test(s))return'SAR';if(/د\.ب|BHD/i.test(s))return'BHD';if(/د\.ك|KWD/i.test(s))return'KWD';if(/د\.إ|AED/i.test(s))return'AED';if(/ر\.ق|QAR/i.test(s))return'QAR';if(/ر\.ع|OMR/i.test(s))return'OMR';if(/€|EUR/i.test(s))return'EUR';if(/£|GBP/i.test(s))return'GBP';return'USD'}
function numeric(v){if(v&&typeof v==='object')v=first(v,['amount','value','price']);if(typeof v==='number')return v;const s=String(v??'').replace(/,/g,'').replace(/[^\d.]/g,'');return s?Number(s):NaN}
function imageOf(o){const v=first(o,['image','goods_img','goodsImg','productImage','product_image','goods_image','goods_image_url','img','main_image']);if(typeof v==='string')return v.startsWith('//')?'https:'+v:v;if(Array.isArray(v)){const x=v.find(z=>typeof z==='string');return x?(x.startsWith('//')?'https:'+x:x):''}if(v&&typeof v==='object')return first(v,['url','src'])||'';return''}
function collect(root,out=[],seen=new WeakSet(),depth=0){if(!root||typeof root!=='object'||depth>22||out.length>1500)return out;if(seen.has(root))return out;seen.add(root);if(Array.isArray(root)){for(const x of root)collect(x,out,seen,depth+1);return out}
 const name=first(root,['goods_name','goodsName','productName','product_name','name','goods_title','title']);
 const raw=first(root,['salePrice','sale_price','goods_price','goodsPrice','retailPrice','retail_price','unit_price','price','mallPrice','mall_price','sku_price']);
 const price=numeric(raw),currency=currencyCode(root,raw),factor=USD_PER_UNIT[currency];
 const qty=numeric(first(root,['quantity','goods_num','goodsNum','count','qty']))||1;
 if(typeof name==='string'&&name.trim()&&Number.isFinite(price)&&price>0&&price<100000&&factor){const img=imageOf(root);out.push({name:name.trim().slice(0,180),priceIQD:Math.round(price*factor*USD_IQD),qty:Math.max(1,Math.min(99,qty)),image:typeof img==='string'&&/^https:\/\//i.test(img)?img:''});}
 for(const v of Object.values(root))if(v&&typeof v==='object')collect(v,out,seen,depth+1);return out;
}
function parsePage(html){const found=[];const scripts=/<script\b([^>]*)>([\s\S]*?)<\/script>/gi;let m;while((m=scripts.exec(html))){const attrs=m[1]||'',body=m[2]||'';if(!body.trim())continue;const type=(attrs.match(/type=["']([^"']+)/i)||[])[1]||'';if(/json|ld\+json/i.test(type)||/^\s*[\[{]/.test(body)){try{collect(JSON.parse(body),found)}catch{}}
 // SHEIN pages frequently embed serialized application state in script text.
 if(/goods_name|goodsName|productName|goods_price|salePrice|cartList|goodsList/i.test(body)){for(const key of ['goods_name','goodsName','productName','product_name']){const rx=new RegExp('"'+key+'"\\s*:\\s*"((?:\\\\.|[^"\\\\]){2,180})"','g');let x;while((x=rx.exec(body))&&found.length<150){const start=Math.max(0,x.index-1600),chunk=body.slice(start,Math.min(body.length,x.index+4200));const priceMatch=chunk.match(/"(?:salePrice|sale_price|goods_price|goodsPrice|retailPrice|price)"\s*:\s*(?:"([^" ]+)"|([\d.]+))/i);if(!priceMatch)continue;const raw=priceMatch[1]||priceMatch[2],cur=currencyCode({},raw+' '+chunk.slice(0,700)),factor=USD_PER_UNIT[cur],price=numeric(raw);if(factor&&Number.isFinite(price)&&price>0)found.push({name:x[1].replace(/\\"/g,'"'),priceIQD:Math.round(price*factor*USD_IQD),qty:1,image:''});}}}
 }
 const unique=new Map();for(const p of found)if(p.name&&p.priceIQD>0){const key=p.name.toLowerCase()+'|'+p.priceIQD;const old=unique.get(key);if(!old||(!old.image&&p.image))unique.set(key,p);}return [...unique.values()].slice(0,100);
}
export default {async fetch(request,env){const url=new URL(request.url);if(request.method==='OPTIONS')return new Response(null,{headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST,GET,OPTIONS','access-control-allow-headers':'content-type'}});if(url.pathname==='/api/health')return json({ok:true,service:'Qitaa',currency:'IQD'});if(url.pathname==='/api/import'&&request.method==='POST'){
 let body;try{body=await request.json()}catch{return json({message:'الرابط غير واضح. تأكد من نسخه كاملاً.'},400)}let target;try{target=new URL(String(body.url||''))}catch{return json({message:'رابط السلة غير صالح.'},400)}if(target.protocol!=='https:'||!/(^|\.)shein\.com$/i.test(target.hostname))return json({message:'الصق رابط مشاركة من SHEIN يبدأ بـ https://'} ,400);
 try{
   // Prefer Cloudflare Browser Rendering when the operator configures its account
   // credentials. It executes page JavaScript; it does not bypass SHEIN login,
   // CAPTCHA, access controls, or bot protections.
   let textBody='', renderMode='basic-fetch';
   if(env.CF_ACCOUNT_ID && env.CF_API_TOKEN){
     const endpoint=`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(env.CF_ACCOUNT_ID)}/browser-run/content`;
     const rendered=await fetch(endpoint,{method:'POST',headers:{'Authorization':`Bearer ${env.CF_API_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify({url:target.href, gotoOptions:{waitUntil:'networkidle2',timeout:45000}}),signal:AbortSignal.timeout(55000)});
     if(rendered.ok){textBody=(await rendered.text()).slice(0,12_000_000);renderMode='browser-rendering';}
     else {const detail=(await rendered.text()).slice(0,500);return json({message:'خدمة المتصفح الآلي لم تعمل. تحقق من تفعيل Browser Run وصلاحية الرمز (Browser Run - Edit). رمز الخطأ: '+rendered.status},502)}
   } else {
     const response=await fetch(target.href,{redirect:'follow',headers:{'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1','Accept':'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8','Accept-Language':'en-US,en;q=0.9,ar;q=0.8','Referer':'https://www.shein.com/'},signal:AbortSignal.timeout(18000)});
     if(!response.ok)return json({message:'تعذر جلب بيانات السلة من SHEIN حالياً. جرّب تفعيل Browser Rendering في إعدادات Cloudflare.'},502);
     const finalUrl=new URL(response.url);if(finalUrl.protocol!=='https:'||!/(^|\.)shein\.com$/i.test(finalUrl.hostname))return json({message:'رابط المشاركة حوّلنا إلى موقع خارج SHEIN، لذلك أوقفنا الاستيراد لحماية بياناتك.'},400);
     textBody=(await response.text()).slice(0,12_000_000);
   }
   const products=parsePage(textBody);
   if(products.length)return json({products,note:`تم العثور على ${products.length} منتجاً من البيانات المتاحة. راجع الأسعار والكميات قبل تأكيد الطلب.`,source:renderMode});
   return json({message:renderMode==='browser-rendering'?'تم فتح صفحة SHEIN بمتصفح آلي، لكن لم تظهر بيانات السلة ضمن المحتوى المتاح. قد تكون تفاصيل السلة محمية أو تتطلب جلسة المستخدم.':'وصلنا إلى رابط SHEIN، لكن الصفحة لم تُظهر بيانات المنتجات بشكل قابل للقراءة. فعّل Browser Rendering من Cloudflare ثم أعد المحاولة.'},422);
 }catch(e){return json({message:'تعذر استيراد السلة حالياً. تحقق من إعداد Browser Rendering ورمز Cloudflare، أو من صلاحية رابط المشاركة. لا يمكن قراءة سلة خاصة أو تجاوز تسجيل الدخول ووسائل الحماية.'},502)}
 }if(url.pathname.startsWith('/api/'))return json({message:'المسار غير موجود.'},404);return env.ASSETS.fetch(request)}};
