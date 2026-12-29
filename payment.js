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
    var b = document.createElement('div'); b.className = 'fp-al'; b.style.background = ok ? '#15803d' : 'rgba(184,70,60,.92)';
    b.innerHTML = '<svg width="30" height="34" viewBox="0 0 24 28"><path fill="#fff" d="M12 0 23 4v9c0 8-6 13-11 15C7 26 1 21 1 13V4z"/><path fill="#b8463c" d="M10.5 7h3v9h-3zm0 11h3v3h-3z"/></svg><span></span>';
    b.lastChild.textContent = msg; document.body.appendChild(b); setTimeout(function () { b.remove(); }, 4500);
  }
  function src(id) { var i = document.getElementById(id); return i ? i.getAttribute('src') : ''; }
  // ছবি না থাকলে নাম দেখাবে
  function pic(box, url, name) {
    box.textContent = name; if (!url) return;
    var i = new Image(); i.onload = function () { box.textContent = ''; box.appendChild(i); }; i.alt = name; i.src = url;
  }
  var M = { bkash: ['bKash', '#be3a70', '*247#', 'payImgBkash'], nagad: ['Nagad', '#cd3430', '*167#', 'payImgNagad'] };

  function open(amount) {
    var sb = window.FFX_SB;
    if (!sb) { alertBox('একটু পরে আবার চেষ্টা করুন।'); return; }
    var logo = document.querySelector('header img'), logoUrl = logo ? logo.src : '';
    var wrap = document.createElement('div'); wrap.className = 'fp'; document.body.appendChild(wrap);
    function page(icon, body) {
      wrap.innerHTML = '<div class="fp-in"><div class="fp-top"><button class="fp-back">' + icon + '</button><button class="fp-x">✕</button></div>' + body + '</div>';
      $('.fp-x', wrap).onclick = function () { wrap.remove(); };
      wrap.scrollTop = 0;
    }
    function choose() {
      var picked = '';
      page('⌂', '<div class="fp-pill"></div><h2>Wallet</h2><div class="fp-bar">মোবাইল ব্যাংকিং</div><div class="fp-grid"></div><button class="fp-pay"></button>');
      $('.fp-back', wrap).onclick = function () { wrap.remove(); };
      pic($('.fp-pill', wrap), logoUrl, '');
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
        page('‹', '<div class="fp-box fp-ban"></div><div class="fp-card"><div class="fp-pill" style="margin:0;border:2px solid #efe8f8;height:74px;width:74px"></div>Wallet</div><div class="fp-card">৳ ' + amt + '</div>'
          + '<div class="fp-col" style="background:' + m[1] + '"><h3>ট্রানজেকশন আইডি দিন</h3><input placeholder="ট্রানজেকশন আইডি দিন"><ul>'
          + '<li>' + m[2] + ' ডায়াল করে আপনার ' + m[0] + ' মোবাইল মেনুতে যান অথবা ' + m[0] + ' অ্যাপ খুলুন।</li><li>Send Money -এ ক্লিক করুন।</li>'
          + '<li>এই নম্বরে টাকা পাঠান।<b>' + num + '</b><button class="fp-copy">⧉ কপি</button></li><li>টাকার পরিমাণঃ<b>' + amt + '</b></li>'
          + '<li>নিশ্চিত করে এখন আপনার ' + m[0] + ' PIN লিখুন।</li><li>টাকা পাঠান এবং ট্রানজ্যাকশন আইডি কপি করুন।</li><li>ট্রানজ্যাকশন আইডি লিখে ভেরিফাই চাপুন।</li></ul></div><button class="fp-ver">ভেরিফাই</button>');
        $('.fp-back', wrap).onclick = choose;
        pic($('.fp-ban', wrap), src(m[3]), m[0]);
        pic($('.fp-card .fp-pill', wrap), logoUrl, '');
        $('.fp-copy', wrap).onclick = function () { navigator.clipboard.writeText(num).then(function () { alertBox('নম্বর কপি হয়েছে।', true); }); };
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
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  window.onAddMoney = function (d) { open(d.amount); };
})();
