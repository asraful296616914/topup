// Google লগইন (Supabase)
(function () {
  var URL_ = 'https://qhbhkvfiirimqhwohasp.supabase.co';
  var KEY = 'sb_publishable_9_D1Vhan9v-7gSM6CGJGYQ_eJ0KaXR6'; // public key
  var STORE = 'sb-qhbhkvfiirimqhwohasp-auth-token';
  try { window.FFX_LOGGED = !!localStorage.getItem(STORE); } catch (e) { window.FFX_LOGGED = false; }

  function $(id) { return document.getElementById(id); }
  function toast(m) {
    var t = $('toast'); if (!t) return;
    t.textContent = m; t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function show(sb, user) {
    var m = user.user_metadata || {};
    var name = m.full_name || m.name || '';
    var pic = m.avatar_url || '';
    if (window.setProfile) window.setProfile({ loggedIn: true, name: name, email: user.email, avatar: pic });
    $('accName').textContent = 'Hi, ' + (name || 'User');
    $('accMail').textContent = user.email || '';
    if (pic) { var im = document.createElement('img'); im.src = pic; im.alt = 'Profile'; $('accAv').innerHTML = ''; $('accAv').appendChild(im); }
    sb.from('wallets').select('balance').maybeSingle().then(function (w) {
      if (window.setProfile) window.setProfile({ loggedIn: true, name: name, email: user.email, avatar: pic, balance: w.data ? w.data.balance : 0 });
    });
    var lo = $('accLo');
    lo.querySelector('span').textContent = 'Logout';
    lo.querySelector('use').setAttribute('href', '#a-power');
    lo.onclick = function () { sb.auth.signOut().then(function () { location.href = '/'; }); };
  }
  function start() {
    var sb = window.supabase.createClient(URL_, KEY, { auth: { flowType: 'pkce' } });
    window.FFX_SB = sb;
    $('lgGoogle').onclick = function () {
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/' } })
        .then(function (r) { if (r.error) toast('লগইন করা যায়নি'); });
    };
    sb.auth.getSession().then(function (r) {
      var s = r.data.session;
      // পেজের বাটনগুলো লগইন অবস্থা শুরুতে পড়ে, তাই অবস্থা বদলালে একবার রিলোড
      if (!!s !== window.FFX_LOGGED) { location.replace(location.origin + '/'); return; }
      if (s) show(sb, s.user);
    });
  }
  window.addEventListener('DOMContentLoaded', function () {
    var lib = document.createElement('script');
    lib.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    lib.onload = start;
    document.head.appendChild(lib);
  });
})();
