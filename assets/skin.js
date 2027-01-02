/* 12/18 新版外觀：把很長的內容先收起來（成交表只露 6 筆、主題卡只露 9 個、首頁每區只露 5 個社區），客人想看再點開。
   內容都還在網頁裡（搜尋引擎照樣看得到），只是預設收起來。 */
(function () {
  function mk(txt, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'sk-more'; b.textContent = txt; b.addEventListener('click', function () { fn(); b.remove(); }); return b; }
  // 目前所在頁的選單反白
  var p = location.pathname;
  document.querySelectorAll('.sk-nav a').forEach(function (a) { var h = a.getAttribute('href'); if ((h === '/' && p === '/') || (h !== '/' && p.indexOf(h) === 0)) a.classList.add('cur'); });
  // 社區頁、主題頁等不在選單上的頁，歸在「高雄房價」底下反白（老闆 12/19：要看得出現在在哪個項目）
  if (!document.querySelector('.sk-nav a.cur')) { var gp = document.querySelector('.sk-nav a[href="/kaohsiung-price/"]'); if (gp) gp.classList.add('cur'); }
  document.querySelectorAll('.sk-nav a.cur').forEach(function (a) { a.setAttribute('aria-current', 'page'); });
  // 12/19 小美審稿：卡片上的「約 XX 萬/坪」變成重點（加粗、橘色、較大）
  document.querySelectorAll('.card2, .near a').forEach(function (c) {
    c.innerHTML = c.innerHTML.replace(/(約\s*[\d,.]+\s*萬\/坪)(（含車位）)?/, function (m, a, b) { return '<strong class="sk-price">' + a + '</strong>' + (b ? '<small class="sk-pk">' + b + '</small>' : ''); });
  });
  // 1) 成交表：超過 8 筆只露 6 筆
  document.querySelectorAll('.scroll table').forEach(function (t) {
    var rows = [].slice.call(t.querySelectorAll('tr')).filter(function (r) { return !r.querySelector('th'); });
    if (rows.length <= 8) return;
    rows.slice(6).forEach(function (r) { r.classList.add('sk-h'); });
    var box = t.closest('.scroll'); box.parentNode.insertBefore(mk('看全部 ' + rows.length + ' 筆成交 ▾', function () { rows.forEach(function (r) { r.classList.remove('sk-h'); }); }), box.nextSibling);
  });
  // 2) 主題頁卡片：超過 12 個只露 9 個
  document.querySelectorAll('.grid').forEach(function (g) {
    if (g.id === 'clist') return;
    var cs = [].slice.call(g.children).filter(function (c) { return c.classList.contains('card2'); });
    if (cs.length <= 1e9) return; // 12/19 老闆：主題卡全部直接列出，不收起來
    cs.slice(9).forEach(function (c) { c.classList.add('sk-h'); });
    g.appendChild(mk('看更多（還有 ' + (cs.length - 9) + ' 個）▾', function () { cs.forEach(function (c) { c.classList.remove('sk-h'); }); }));
  });
  // 3) 首頁社區清單：每區只露 5 個；搜尋或選某一區才全部打開，按回「全部」再收起
  var cl = document.getElementById('clist') || document.getElementById('cardgrid');
  var dsel = document.getElementById('dsel');
  if (cl) {
    var groups = [], cur = null;
    [].slice.call(cl.children).forEach(function (el) {
      if (el.classList.contains('dh')) { cur = { h: el, cards: [] }; groups.push(cur); }
      else if (el.classList.contains('card2') && cur) cur.cards.push(el);
    });
    var btns = [];
    groups.forEach(function (gp) {
      if (gp.cards.length <= 5) return;
      gp.cards.slice(5).forEach(function (c) { c.classList.add('sk-h'); });
      var name = (gp.h.getAttribute('data-dh') || '本區');
      var rest = gp.cards.slice(5);
      var b = mk('看' + name + '全部 ' + gp.cards.length + ' 個社區 ▾', function () { rest.forEach(function (c) { c.classList.remove('sk-h'); }); });
      gp.cards[gp.cards.length - 1].after(b); btns.push({ b: b, rest: rest });
    });
    var q = document.getElementById('q') || document.getElementById('dq');
    function sync() {
      var on = document.querySelector('.chip.on');
      var open = !!((q && q.value.trim()) || (on && on.getAttribute('data-f')) || (dsel && dsel.value !== 'all' && dsel.value !== '7'));
      btns.forEach(function (x) {
        x.rest.forEach(function (c) { c.classList.toggle('sk-h', !open); });
        if (open) x.b.remove(); else x.rest[x.rest.length - 1].after(x.b);
      });
    }
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.chip')) sync(); });
    if (q) q.addEventListener('input', sync);
    if (dsel) dsel.addEventListener('change', sync);
  }
})();

// 12/20 老闆：原版與活力版吉祥物交替出現
(function () {
  var s = [].reduce.call(location.pathname, function (a, c) { return a + c.charCodeAt(0); }, 0);
  function alt(sel, off) {
    [].forEach.call(document.querySelectorAll(sel), function (el, i) { if ((s + off + i) % 2) el.classList.add('m2'); });
  }
  alt('.sk h2', 0); alt('.sk .dh .dn', 1); alt('.sk .sk-brand', 0); alt('.sk footer .wrap', 1);
  [].forEach.call(document.querySelectorAll('img.sk-mascot'), function (im, i) {
    if ((s + i) % 2 === 0) { im.src = im.getAttribute('src').replace('mascot.webp', 'mascot2.webp'); im.width = 334; }
  });
  // 12/20 老闆：結尾聯絡區右邊很空，兩款吉祥物都放
  [].forEach.call(document.querySelectorAll('.cta > img.sk-mascot'), function (im) {
    var c = im.cloneNode(), u = im.getAttribute('src');
    c.src = /mascot2\.webp/.test(u) ? u.replace('mascot2.webp', 'mascot.webp') : u.replace('mascot.webp', 'mascot2.webp');
    c.classList.add('sk-mascot-b'); im.after(c); im.parentNode.classList.add('sk-two');
  });
})();

// 12/20 老闆：加 LINE 官方帳號好友（首頁放主視覺下方，其他頁放頁尾前）
(function () {
  var u = 'https://line.me/R/ti/p/@731lfbda';
  var d = document.createElement('a');
  d.className = 'sk-oa'; d.href = u; d.target = '_blank'; d.rel = 'noopener';
  d.innerHTML = '<span class="sk-oa-i">LINE</span><span class="sk-oa-t"><b>加入官方帳號好友</b><small>新物件、社區行情、降價消息第一時間通知您</small></span><span class="sk-oa-b">加好友 ›</span>';
  var hero = document.querySelector('.hero');
  if (location.pathname === '/' && hero) { hero.after(d); return; }
  var f = document.querySelector('footer');
  if (f) f.before(d);
})();

// 12/23 老闆同意：竣翔 Q 版角色（ChatGPT 生圖、去背）。只放空白處，不蓋照片與文字。
(function () {
  var V = '?v=20261223a';
  // 1) 12/31 減量：加 LINE 好友條旁的揮手竣翔拿掉
  // 12/31 減量：頁尾兩隻小房子拿掉（結尾聯絡區已有一隻）
  var st = document.createElement('style');
  st.textContent = '.sk footer .wrap::before,.sk footer .wrap.m2::before{display:none!important}';
  document.head.appendChild(st);
  // 2) 找不到網頁（404）：竣翔指路帶回首頁
  var h = document.querySelector('.cta h2');
  if (h && h.textContent.trim() === '找不到這個網頁') {
    var f = document.createElement('div');
    f.className = 'sk-404jx';
    f.innerHTML = '<img src="/assets/jx-point.webp' + V + '" alt="" aria-hidden="true" width="173" height="240"><span>這頁走丟了！<br>我帶您回首頁看房 👉</span>';
    h.parentNode.insertBefore(f, h);
  }
  // 3) 我在賣的房子：每張物件卡的價錢那一行右邊放小竣翔（兩款交替）
  [].forEach.call(document.querySelectorAll('.lc .pr'), function (p, i) {
    var im = document.createElement('img');
    im.className = 'sk-prjx'; im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.loading = 'lazy';
    im.src = '/assets/' + (i % 2 ? 'jx-point-s.webp' : 'jx-key-s.webp') + V; im.width = 36; im.height = 52;
    p.classList.add('sk-prrow'); p.appendChild(im);
  });
})();
// 12/23 老闆同意（小搜＋小美方案）：竣翔 LINE 貼圖用在全站各區標題旁，貼圖的字要對上區塊內容。
// 標題前的小房子拿掉（太小太多），小房子只留左上標誌、頁尾、結尾聯絡區。每張貼圖一頁只出現一次，一頁最多 7 張。
(function () {
  var V = '?v=20261223b';
  var R = [
    [/3 ?步驟|找適合/, 'jiaogeiwo'], [/影片/, 'video'], [/新聞/, 'goodnews'], [/主題/, 'recommend'],
    [/小知識|流程|簽約|稅|貸款|房貸/, 'process'], [/生活圈|周邊|地圖|交通|捷運|輕軌/, 'life'],
    [/常見問題|問答/, 'research'], [/整修|裝修|改裝|翻新/, 'reno'],
    [/房型|格局|透天|預售/, 'types'], [/屋主|估價/, 'valuation'],
    [/成交|行情|實價|價格|房價|單價|每坪/, 'analysis'], [/留言|聯絡|問我/, 'service'],
    [/在賣|物件/, 'dreamhome'], [/其他社區|附近社區|同區/, 'buy'], [/學區|學校|社區介紹|基本資料|規模/, 'local']
  ];
  // 12/31 減量（老闆同意小搜＋小美建議）：首頁標題旁只留「交給我」（新聞標題位置留給節日貼圖），其他頁標題旁一律不放
  var ALLOW = location.pathname === '/' ? { jiaogeiwo: 1, goodnews: 1 } : {};
  var used = {}, n = 0, MAX = location.pathname === '/' ? 12 : 7;
  [].forEach.call(document.querySelectorAll('.sk h2'), function (h) {
    if (n >= MAX || h.closest('.cta') || h.querySelector('img')) return;
    var t = h.textContent;
    for (var i = 0; i < R.length; i++) {
      if (R[i][0].test(t) && !used[R[i][1]]) {
        if (!ALLOW[R[i][1]]) return;
        used[R[i][1]] = 1; n++;
        var im = document.createElement('img');
        im.className = 'sk-stk'; im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.loading = 'lazy';
        im.src = '/assets/st-' + R[i][1] + '.webp' + V;
        h.classList.add('sk-st'); h.appendChild(im);
        // 12/26 老闆：貼圖不要超過格子——標題在有框的格子最上面時，貼圖不往上借空間
        var box = h.parentElement, bs = getComputedStyle(box);
        if (parseFloat(bs.borderTopWidth) > 0 && h.getBoundingClientRect().top - box.getBoundingClientRect().top < 70) {
          im.style.marginTop = '6px'; im.style.alignSelf = 'flex-start';
        }
        return;
      }
    }
  });
  // 結尾聯絡區：一隻小房子＋一張「交給竣翔最安心」
  [].forEach.call(document.querySelectorAll('.cta .sk-mascot-b'), function (im) {
    im.src = '/assets/st-anxin.webp' + V; im.removeAttribute('width'); im.classList.add('sk-ctast');
  });
  // 找不到網頁：竣翔「什麼？！」
  var h4 = document.querySelector('.sk-404jx img');
  if (h4) h4.src = '/assets/st-what.webp' + V;
})();
// 12/26 老闆交代：竣翔節日貼圖上網站。節日前 7 天到當天，結尾聯絡區的貼圖自動換成當期節日貼圖，過了自動換回。
(function () {
  var V = '?v=20261226b';
  var E = [ // [月/日, 貼圖編號, 名稱]；農曆節日逐年寫死
    ['2027-02-06','01','新年'],['2027-02-20','02','元宵節'],['2027-06-09','03','端午節'],['2027-08-08','04','七夕'],['2027-09-15','05','中秋節'],['2027-12-22','06','冬至'],
    ['2028-01-26','01','新年'],['2028-02-09','02','元宵節'],['2028-05-28','03','端午節'],['2028-08-26','04','七夕'],['2028-10-03','05','中秋節'],['2028-12-21','06','冬至']
  ];
  var now = new Date(Date.now() + 8 * 3600e3), Y = now.getUTCFullYear();
  var today = Date.UTC(Y, now.getUTCMonth(), now.getUTCDate());
  [Y, Y + 1].forEach(function (y) {
    var p = function (m, d) { return y + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d; };
    var may1 = new Date(Date.UTC(y, 4, 1)).getUTCDay(), md = 1 + (7 - may1) % 7 + 7; // 五月第二個星期日
    E.push([p(1,1),'07','元旦'],[p(2,14),'08','情人節'],[p(5,md),'09','母親節'],[p(8,8),'10','父親節'],[p(10,10),'11','國慶日'],[p(10,31),'12','萬聖節'],[p(12,25),'13','聖誕節']);
  });
  var best = null, bd = 99;
  E.forEach(function (e) {
    var a = e[0].split('-'), d = (Date.UTC(+a[0], +a[1] - 1, +a[2]) - today) / 864e5;
    if (d >= 0 && d <= 7 && d < bd) { bd = d; best = e; }
  });
  // 12/31 減量：不是節日期間，新聞標題旁不放貼圖
  if (!best) {
    [].forEach.call(document.querySelectorAll('.sk h2 .sk-stk'), function (im) { if (im.src.indexOf('st-goodnews') >= 0) im.remove(); });
    return;
  }
  // 12/31 減量：結尾聯絡區固定「一隻小房子＋一張交給竣翔最安心」，節日也不換成第二隻小房子
  // 12/31 減量：電話、LINE 按鈕旁的節日貼圖拿掉（會搶按鈕）
  // 12/26 老闆：節日貼圖和「當日新聞」標題旁的「有好消息」對調，節日貼圖放大、在新聞日期旁邊
  [].forEach.call(document.querySelectorAll('.sk h2 .sk-stk'), function (im) {
    if (im.src.indexOf('st-goodnews') < 0) return;
    im.src = '/assets/st-fest' + best[1] + '.webp' + V; im.alt = '竣翔祝您' + best[2] + '快樂'; im.removeAttribute('aria-hidden');
    im.classList.add('sk-festnews');
    var sm = window.innerWidth < 761;
    im.style.height = sm ? '86px' : '190px';
    im.style.marginLeft = 'auto'; im.style.marginRight = sm ? '0' : '6%';   // 12/26 老闆：電腦版放右邊空白處
    im.style.marginTop = sm ? '-10px' : '10px'; im.style.marginBottom = sm ? '0' : '-90px';   // 不把標題撐高
  });
  // 12/31 減量：「認識楊竣翔」卡片旁的「有好消息」拿掉（卡片已有本人照片）
})();

/* 避免換行後只剩六個字以內佔一整行 */
(function () {
  var SEL = 'h1,h2,h3,h4,h5,p,li,a,button,summary,label,span,small,strong,b,em,div,td,th,dt,dd,figcaption,blockquote';
  function block(n) { var e = n.parentElement; while (e && getComputedStyle(e).display === 'inline') e = e.parentElement; return e; }
  function short(el) {
    var w = document.createTreeWalker(el, 5), n, r = document.createRange(), top = null, h = 0, cnt = 0, most = 0, lines = 1, bad = false;
    function end() { if (lines > 1 && cnt > 0 && cnt <= 6 && cnt < most * 0.6) bad = true; top = null; cnt = 0; most = 0; lines = 1; }
    while ((n = w.nextNode())) {
      if (n.nodeType === 1) { if (n.tagName === 'BR' && block(n) === el) end(); continue; }
      if (block(n) !== el) continue;
      for (var i = 0; i < n.length; i++) {
        if (/\s/.test(n.data[i])) continue;
        r.setStart(n, i); r.setEnd(n, i + 1);
        var c = r.getClientRects()[0]; if (!c || !c.width) continue;
        if (top === null) { top = c.top; h = c.height; }
        else if (c.top - top > h * 0.6) { top = c.top; h = c.height; lines++; most = Math.max(most, cnt); cnt = 0; }
        cnt++;
      }
    }
    end(); return bad;
  }
  function fix(el) {
    if (el.hasAttribute('data-nw')) { el.setAttribute('style', el.getAttribute('data-nw')); el.removeAttribute('data-nw'); }
    if (!short(el)) return;
    var old = el.getAttribute('style') || '';
    el.setAttribute('data-nw', old);
    function set(k, v) { el.style.setProperty(k, v, 'important'); }
    set('text-wrap', 'balance');
    if (!short(el)) return;
    var cs = getComputedStyle(el), size = parseFloat(cs.fontSize), l = parseFloat(cs.paddingLeft), rt = parseFloat(cs.paddingRight), mid = cs.textAlign === 'center';
    for (var k = 0.97; k >= 0.87; k -= 0.03) { set('font-size', (size * k) + 'px'); if (!short(el)) return; }
    el.setAttribute('style', old); set('text-wrap', 'balance');
    for (var d = 6; d <= el.clientWidth * 0.45; d += 6) {
      set('padding-right', (rt + (mid ? d / 2 : d)) + 'px'); if (mid) set('padding-left', (l + d / 2) + 'px');
      if (!short(el)) return;
    }
    el.setAttribute('style', old);
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) fix(e.target); }); }, { rootMargin: '300px' });
  function scan() { io.disconnect(); [].forEach.call(document.body.querySelectorAll(SEL), function (el) { if (getComputedStyle(el).display !== 'inline' && el.textContent.trim().length > 2) io.observe(el); }); }
  var t, width = window.innerWidth;
  function later() { clearTimeout(t); t = setTimeout(scan, 150); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(scan);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', later);
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true });
  document.addEventListener('toggle', later, true);
  window.addEventListener('resize', function () { if (window.innerWidth !== width) { width = window.innerWidth; later(); } });
})();
