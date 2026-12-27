// bKash / Nagad পেমেন্ট পেজ (Add Money)
(function () {
  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; }
  function alertBox(msg, ok) {
    var b = el('div', 'position:fixed;top:16px;right:12px;max-width:80%;z-index:100001;padding:14px 16px;border-radius:8px;color:#fff;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.25);background:' + (ok ? '#15803d' : '#b23a3a'), (ok ? '✅ ' : '⚠️ ') + msg);
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, 4500);
  }
  var BTN = 'display:block;width:100%;border:0;border-radius:12px;padding:15px;margin-top:12px;font-size:17px;font-weight:700;color:#fff;background:';

  function open(amount) {
    var sb = window.FFX_SB;
    if (!sb) { alertBox('একটু পরে আবার চেষ্টা করুন।'); return; }
    var wrap = el('div', 'position:fixed;inset:0;z-index:100000;overflow:auto;background:#f1f5fd;color:#111;padding:16px');
    var box = el('div', 'max-width:440px;margin:0 auto;text-align:center');
    wrap.appendChild(box); document.body.appendChild(wrap);
    function head() {
      box.textContent = '';
      var x = el('button', 'float:right;border:0;background:none;font-size:26px', '✕'); x.onclick = function () { wrap.remove(); }; box.appendChild(x);
      var logo = document.querySelector('header img');
      if (logo) { var im = el('img', 'display:block;clear:both;height:80px;max-width:70%;object-fit:contain;margin:0 auto'); im.src = logo.src; box.appendChild(im); }
      box.appendChild(el('h2', 'clear:both;margin:12px 0', '৳ ' + amount));
    }
    function choose() {
      head();
      [['bkash', 'bKash', '#d12a6b', '*247#'], ['nagad', 'Nagad', '#d1342f', '*167#']].forEach(function (m) {
        var b = el('button', BTN + m[2], m[1]); b.onclick = function () { pay(m); }; box.appendChild(b);
      });
    }
    function pay(m) {
      sb.from('payment_settings').select('bkash,nagad').single().then(function (r) {
        if (r.error) { alertBox('নম্বর আনা যায়নি।'); return; }
        var num = r.data[m[0]];
        head();
        var card = el('div', 'background:' + m[2] + ';color:#fff;border-radius:14px;padding:18px;text-align:left;line-height:1.9');
        card.appendChild(el('h3', 'text-align:center;margin:0 0 10px', 'ট্রানজেকশন আইডি দিন'));
        var inp = el('input', 'width:100%;box-sizing:border-box;padding:14px;border:0;border-radius:10px;font-size:16px;color:#111;background:#fff'); inp.placeholder = 'ট্রানজেকশন আইডি দিন'; card.appendChild(inp);
        [m[3] + ' ডায়াল করুন অথবা ' + m[1] + ' অ্যাপ খুলুন।', 'Send Money-তে ক্লিক করুন।', 'এই নম্বরে টাকা পাঠান: ' + num, 'টাকার পরিমাণ: ' + amount, 'আপনার PIN দিয়ে নিশ্চিত করুন।', 'ট্রানজেকশন আইডি লিখে ভেরিফাই চাপুন।'].forEach(function (t) { card.appendChild(el('div', 'border-top:1px solid rgba(255,255,255,.2);padding:6px 0', '• ' + t)); });
        var cp = el('button', BTN + 'rgba(0,0,0,.25)', 'নম্বর কপি করুন'); cp.onclick = function () { navigator.clipboard.writeText(num).then(function () { alertBox('নম্বর কপি হয়েছে।', true); }); }; card.appendChild(cp);
        box.appendChild(card);
        var v = el('button', BTN + '#9f1d24', 'ভেরিফাই');
        v.onclick = function () {
          var trx = inp.value.trim();
          if (!trx) { alertBox('ট্রানজেকশন আইডি দিন।'); return; }
          v.disabled = true;
          sb.rpc('add_money', { p_trx: trx }).then(function (res) {
            v.disabled = false;
            if (res.data === 'ok') { alertBox('টাকা ওয়ালেটে যোগ হয়েছে।', true); setTimeout(function () { location.replace('/'); }, 1800); }
            else if (res.data === 'used') alertBox('এই ট্রানজেকশন আইডি আগে ব্যবহার হয়েছে।');
            else alertBox('ট্রানজেকশন আইডি পাওয়া যায়নি। কয়েক মিনিট পর আবার চেষ্টা করুন।');
          });
        };
        box.appendChild(v);
      });
    }
    choose();
  }
  window.onAddMoney = function (d) { open(d.amount); };
})();
