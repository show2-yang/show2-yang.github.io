/* 12/08 右下角「到最上方／到最下方」按鈕（每一頁都有）；12/09 首頁以外每頁加「回首頁」 */
(function(){
  if(document.getElementById('jumpbtns'))return;
  var css='#jumpbtns{position:fixed;right:12px;bottom:20px;z-index:60;display:flex;flex-direction:column;gap:8px}'
   +'#jumpbtns button{width:46px;height:46px;border-radius:50%;border:2px solid #243b5a;background:#fff;color:#243b5a;font-size:22px;font-weight:900;line-height:1;cursor:pointer;box-shadow:2px 2px 0 rgba(36,59,90,.25);opacity:.92;padding:0}'
   +'#jumpbtns button:active{transform:translate(1px,1px);box-shadow:1px 1px 0 rgba(36,59,90,.25)}'
   +'@media(max-width:760px){#jumpbtns{right:10px;bottom:calc(78px + env(safe-area-inset-bottom))}#jumpbtns button{width:42px;height:42px;font-size:20px}}'
   +'#jumpbtns a.homebtn{align-self:flex-end;display:block;padding:0 14px;height:42px;line-height:38px;border-radius:21px;border:2px solid #243b5a;background:#d4573b;color:#fff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:2px 2px 0 rgba(36,59,90,.25);white-space:nowrap}'
   +'#jumpbtns a.homebtn:active{transform:translate(1px,1px)}'
   +'@media print{#jumpbtns{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var box=document.createElement('div');box.id='jumpbtns';
  function mk(txt,label,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;box.appendChild(b);}
  var pn=location.pathname;
  if(pn!=='/'&&pn!=='/index.html'){var h=document.createElement('a');h.className='homebtn';h.href='/';h.textContent='回首頁';h.title='回到首頁';h.setAttribute('aria-label','回到首頁');box.appendChild(h);}
  mk('▲','到最上方',function(){window.scrollTo({top:0,behavior:'instant'});});
  mk('▼','到最下方',function(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});});
  document.body.appendChild(box);
})();
