// bKash / Nagad পেমেন্ট পেজ
(function () {
  var css = '.fp{position:fixed;inset:0;z-index:100000;overflow:auto;background:#f3eefd;font-family:inherit;color:#6b7c99;text-align:center}'
  + '.fp *{box-sizing:border-box}.fp-in{max-width:440px;margin:0 auto;padding:30px 24px 110px}'
  + '.fp-top{display:flex;justify-content:space-between;background:#fcfaff;border-radius:12px;padding:14px 20px}.fp-top button{border:0;background:none;font-size:24px;color:#6b7c99}'
  + '.fp-pill{width:120px;height:80px;margin:28px auto 10px;background:#fff;border-radius:40px;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-pill img{max-width:92px;max-height:64px}'
  + '.fp h2{margin:10px 0 40px;font-size:26px}.fp-bar{background:#3d00b8;color:#fff;padding:13px;border-radius:8px}'
  + '.fp-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:34px;padding:0 4px}'
  + '.fp-box{height:80px;background:#fff;border:2px solid #ebe8f0;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:#444;padding:6px}.fp-box.on{border-color:#3d00b8}.fp-box img{max-width:100%;max-height:64px}'
  + '.fp-pay{position:fixed;left:0;right:0;bottom:0;border:0;border-radius:24px 24px 0 0;background:#e6d6ff;color:#470ac2;font-size:20px;font-weight:700;padding:26px}'
  + '.fp-card{background:#fff;border-radius:10px;margin-top:14px;padding:14px 18px;text-align:left;display:flex;align-items:center;gap:20px;font-size:20px;font-weight:700}'
  + '.fp-ban{height:80px;margin-top:14px;justify-content:center;border:1px solid #ebe8f0;border-radius:28px}'
  + '.fp-col{margin-top:10px;border-radius:10px;padding:18px 16px 8px;color:#fff;text-align:left}.fp-col h3{text-align:center;margin:0 0 14px;font-size:21px;line-height:1.35;font-weight:700}'
  + '.fp-col input{width:100%;padding:12px 16px;border:2px solid #efa9bd;border-radius:10px;font-size:18px;line-height:1.35;background:#fff;color:#111;min-height:52px}'
  + '.fp-col ul{list-style:disc;padding-left:18px;margin:12px 0 0}.fp-col li{padding:8px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:17px;line-height:1.45}.fp-col b{color:#ffe566;margin-left:6px;font-weight:800}'
  + '.fp-copy{display:block;margin-top:6px;border:0;border-radius:7px;padding:7px 16px;background:rgba(0,0,0,.2);color:#fff;font-size:16px;font-weight:700}'
  + '.fp-ver{width:100%;border:0;border-radius:10px;margin-top:22px;padding:18px;background:#a01f26;color:#fff;font-size:18px;font-weight:700}'
  + '.fp-al{position:fixed;top:20px;left:50%;right:auto;transform:translateX(-50%);width:min(560px,calc(100% - 32px));z-index:100001;display:flex;gap:14px;align-items:center;padding:17px 20px;border-radius:7px;color:#fff;text-align:left;font-size:20px;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.18)}'
  + '@media(max-width:380px){.fp-col{padding:16px 14px 7px}.fp-col h3{font-size:20px}.fp-col li{font-size:16px}.fp-al{font-size:18px;padding:14px 16px}}';
  function $(q, r) { return r.querySelector(q); }
  function alertBox(msg, ok) {
    var b = document.createElement('div'); b.className = ok ? 'fp-al ok' : 'fp-al'; b.style.background = ok ? '#15803d' : 'rgba(184,70,60,.92)';
    b.innerHTML = ok ? '<b>✓</b><span></span>' : '<svg width="30" height="34" viewBox="0 0 24 28"><path fill="#fff" d="M12 0 23 4v9c0 8-6 13-11 15C7 26 1 21 1 13V4z"/><path fill="#b8463c" d="M10.5 7h3v9h-3zm0 11h3v3h-3z"/></svg><span></span>';
    b.lastChild.textContent = msg; [].forEach.call(document.querySelectorAll('.fp-al'), function (o) { o.remove(); }); document.body.appendChild(b); void b.offsetWidth; b.classList.add('show'); setTimeout(function () { b.classList.remove('show'); setTimeout(function () { b.remove(); }, 400); }, 3500);
  }
  function src(id) { var i = document.getElementById(id); return i ? i.getAttribute('src') : ''; }
  // ছবি না থাকলে নাম দেখাবে
  function pic(box, url, name) {
    box.textContent = name; if (!url) return;
    var i = new Image(); i.onload = function () { box.textContent = ''; box.appendChild(i); }; i.alt = name; i.src = url;
  }
  var M = { bkash: ['bKash', '#be3a70', '*247#', 'payImgBkash'], nagad: ['Nagad', '#cd3430', '*167#', 'payImgNagad'] };

  function siteName() { var l = document.querySelector('header img'); return window.__SITE || (l && l.alt) || 'Wallet'; }
  // অ্যাডমিন প্যানেলে দেওয়া সাইটের Telegram সাপোর্ট লিংকই ব্যবহার হবে
  function support() {
    if (window.syncAccountLinks) window.syncAccountLinks();
    var a = document.querySelector('[data-link="telegram-channel"]');
    if (a && /^https?:/i.test(a.getAttribute('href'))) a.click();
    else alertBox('সাপোর্ট লিংক এখনো দেওয়া হয়নি।');
  }

  function open(amount) {
    var sb = window.FFX_SB;
    if (!sb) { alertBox('একটু পরে আবার চেষ্টা করুন।'); return; }
    var logo = document.querySelector('header img'), logoUrl = logo ? logo.src : '';
    var wrap = document.createElement('div'); wrap.className = 'fp'; document.body.appendChild(wrap);
    function page(icon, body) {
      wrap.innerHTML = '<div class="fp-in"><div class="fp-top"><button class="fp-back">' + icon + '</button><button class="fp-x"><svg class="ic" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>' + body + '</div>';
      $('.fp-x', wrap).onclick = function () { wrap.remove(); };
      wrap.scrollTop = 0;
    }
    function choose() {
      var picked = '';
      page("<svg class=\"ic\" viewBox=\"0 0 24 24\"><path d=\"M3 10l9-7 9 7v11H3zM9 21v-7h6v7\"/></svg>", '<div class="fp-pill"></div><h2></h2><div class="fp-acts"><button data-a="sup"><svg class="ic" viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3z"/></svg>সাপোর্ট</button><button data-a="info"><svg class="ic" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7v.1"/></svg>তথ্যাদি</button><button data-a="det"><svg class="ic" viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></svg>বিস্তারিত</button></div><div class="fp-bar">মোবাইল ব্যাংকিং</div><div class="fp-grid"></div><button class="fp-pay"></button>');
      $('.fp-back', wrap).onclick = function () { wrap.remove(); };
      pic($('.fp-pill', wrap), logoUrl, '');
      $('h2', wrap).textContent = siteName();
      $('[data-a=sup]', wrap).onclick = support;
      $('[data-a=info]', wrap).onclick = function () { alertBox('মাধ্যম বাছাই করে Send Money করুন, তারপর ট্রানজেকশন আইডি দিন।', true); };
      $('[data-a=det]', wrap).onclick = function () { alertBox('পরিমাণ: ' + Number(amount).toFixed(2) + ' BDT', true); };
      Object.keys(M).forEach(function (k) {
        var b = document.createElement('button'); b.className = 'fp-box'; pic(b, src(M[k][3]), M[k][0]);
        b.onclick = function () { picked = k; [].forEach.call(wrap.querySelectorAll('.fp-box'), function (x) { x.classList.toggle('on', x === b); }); pay(k); };
        $('.fp-grid', wrap).appendChild(b);
      });
      var p = $('.fp-pay', wrap); p.textContent = 'পে করুন ' + Number(amount).toFixed(2);
      p.onclick = function () { if (picked) pay(picked); else alertBox('পেমেন্ট মাধ্যম বাছাই করুন।'); };
    }
    function pay(k) {
      var m = M[k];
      var own = (window.FFX_PAY_NUMS || {})[k];
      var get = own ? Promise.resolve({ data: window.FFX_PAY_NUMS }) : sb.from('payment_settings').select('bkash,nagad').single();
      get.then(function (r) {
        if (r.error) { alertBox('নম্বর আনা যায়নি।'); return; }
        var num = String(r.data[k]).replace(/[^0-9+]/g, ''), amt = Number(amount);
        page("<svg class=\"ic\" viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\"/></svg>", '<div class="fp-box fp-ban"></div><div class="fp-card"><div class="fp-pill" style="margin:0;border:2px solid #efe8f8;height:74px;width:74px"></div><span class="fp-name"></span></div><div class="fp-card">৳ ' + amt + '</div>'
          + '<div class="fp-col" style="background:' + m[1] + '"><h3>ট্রানজেকশন আইডি দিন</h3><input placeholder="ট্রানজেকশন আইডি দিন"><ul>'
          + '<li>' + m[2] + ' ডায়াল করে আপনার ' + m[0] + ' মোবাইল মেনুতে যান অথবা ' + m[0] + ' অ্যাপ খুলুন।</li><li>Send Money -এ ক্লিক করুন।</li>'
          + '<li>এই নম্বরে টাকা পাঠান।<b>' + num + '</b><button class="fp-copy"><svg viewBox="0 0 24 24"><path d="M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2M14 4h2a2 2 0 0 1 2 2v4M9 2h4v4H9zM21 14H10m3-3-3 3 3 3"/></svg>কপি</button></li><li>টাকার পরিমাণঃ<b>' + amt + '</b></li>'
          + '<li>নিশ্চিত করে এখন আপনার ' + m[0] + ' PIN লিখুন।</li><li>টাকা পাঠান এবং ট্রানজ্যাকশন আইডি কপি করুন।</li><li>ট্রানজ্যাকশন আইডি লিখে ভেরিফাই চাপুন।</li></ul></div><button class="fp-ver">ভেরিফাই</button>');
        $('.fp-back', wrap).onclick = choose;
        pic($('.fp-ban', wrap), src(m[3]), m[0]);
        pic($('.fp-card .fp-pill', wrap), logoUrl, '');
        $('.fp-name', wrap).textContent = siteName();
        $('.fp-copy', wrap).onclick = function () { navigator.clipboard.writeText(num).then(function () { alertBox('কপি হয়েছে!', true); }, function () { alertBox('কপি হয়নি, নম্বরটি চেপে ধরে কপি করুন।'); }); };
        var v = $('.fp-ver', wrap);
        v.onclick = function () {
          var trx = $('input', wrap).value.trim();
          if (!trx) { alertBox('ট্রানজেকশন আইডি দিন।'); return; }
          v.disabled = true;
          sb.rpc('add_money', { p_trx: trx }).then(function (res) {
            v.disabled = false;
            if (res.data === 'ok') { alertBox('টাকা ওয়ালেটে যোগ হয়েছে।', true); setTimeout(function () { location.replace('/'); }, 1800); }
            else if (res.data === 'used') alertBox('এই ট্রানজেকশন আইডি আগে ব্যবহার হয়েছে।');
            else alertBox('ট্রানজেকশন আইডি পাওয়া যায়নি। কয়েক মিনিট পর আবার চেষ্টা করুন।');
          });
        };
      });
    }
    choose();
  }
  var st = document.createElement('style'); st.textContent = css + ".fp{background:#f2f7fe}.fp::before{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2730%27%20height%3D%2742%27%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e6eefa%27%20stroke-width%3D%271.3%27%3E%3Cpath%20transform%3D%27translate%280%200%29%27%20d%3D%27M15%200C16%203%2017%204%2020%204V8C26%209%2030%2014%2030%2021S26%2033%2020%2034V38C17%2038%2016%2039%2015%2042C14%2039%2013%2038%2010%2038V34C4%2033%200%2028%200%2021S4%209%2010%208V4C13%204%2014%203%2015%200Z%27/%3E%3Cpath%20transform%3D%27translate%28-15%20-21%29%27%20d%3D%27M15%200C16%203%2017%204%2020%204V8C26%209%2030%2014%2030%2021S26%2033%2020%2034V38C17%2038%2016%2039%2015%2042C14%2039%2013%2038%2010%2038V34C4%2033%200%2028%200%2021S4%209%2010%208V4C13%204%2014%203%2015%200Z%27/%3E%3Cpath%20transform%3D%27translate%2815%20-21%29%27%20d%3D%27M15%200C16%203%2017%204%2020%204V8C26%209%2030%2014%2030%2021S26%2033%2020%2034V38C17%2038%2016%2039%2015%2042C14%2039%2013%2038%2010%2038V34C4%2033%200%2028%200%2021S4%209%2010%208V4C13%204%2014%203%2015%200Z%27/%3E%3Cpath%20transform%3D%27translate%28-15%2021%29%27%20d%3D%27M15%200C16%203%2017%204%2020%204V8C26%209%2030%2014%2030%2021S26%2033%2020%2034V38C17%2038%2016%2039%2015%2042C14%2039%2013%2038%2010%2038V34C4%2033%200%2028%200%2021S4%209%2010%208V4C13%204%2014%203%2015%200Z%27/%3E%3Cpath%20transform%3D%27translate%2815%2021%29%27%20d%3D%27M15%200C16%203%2017%204%2020%204V8C26%209%2030%2014%2030%2021S26%2033%2020%2034V38C17%2038%2016%2039%2015%2042C14%2039%2013%2038%2010%2038V34C4%2033%200%2028%200%2021S4%209%2010%208V4C13%204%2014%203%2015%200Z%27/%3E%3C/g%3E%3C/svg%3E\");-webkit-mask-image:linear-gradient(#000 25%,transparent 90%);mask-image:linear-gradient(#000 25%,transparent 90%)}.fp-top{height:50px;padding:0 20px;align-items:center;background:#fafcff}.fp-bar{background:#004db8}.fp-grid{gap:24px;margin-top:22px;padding:0 10px}.fp-box{height:66px}.fp-box img{max-height:40px}.fp-box.on{border-color:#004db8}.fp-pay{background:#d4e5fe;color:#0b56c4}.fp-ban{height:64px}.fp-ban img{max-height:42px}.fp-card:not(.fp-ban){padding-top:8px;padding-bottom:8px}.fp-ver{background:#a11f27}.fp-acts{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:18px}.fp-acts button{border:0;border-radius:12px;background:#fff;color:#6d7f9a;padding:12px 4px;font:inherit}.fp-acts svg{display:block;margin:0 auto 4px}.fp svg.ic,.fp-acts svg,.fp-copy svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.fp-copy{display:flex;align-items:center;gap:10px}.fp-copy svg{width:17px;height:17px}.fp-al.ok{top:12px;left:auto;right:12px;transform:none;width:min(78vw,320px);padding:9px 16px;border-radius:3px;font-size:17px;background:rgba(67,154,75,.74)!important}" + ".fp-al,.fp-al.ok{top:14px;left:auto;right:10px;width:auto;max-width:min(80vw,320px);gap:10px;padding:10px 14px;border-radius:10px;font-size:15px;line-height:1.45;transform:translateX(calc(100% + 20px));transition:transform .35s ease}.fp-al.show{transform:none}.fp-al svg{width:20px;height:23px;flex:none}"; document.head.appendChild(st);
  window.onAddMoney = function (d) { open(d.amount); };
})();
