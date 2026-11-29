(() => {
  const base = new URL('.', location.href);
  base.search = ''; base.hash = '';
  const embed = new URL('embed.js', base).href;
  const snippet = `<script src="${embed}"><\/script>`;
  const bookmark = `javascript:(function(){var s=document.createElement('script');s.src=${JSON.stringify(embed)};document.documentElement.appendChild(s)})()`;
  document.querySelector('#snippet').textContent = snippet;
  let timer;
  function toast(message) {const el=document.querySelector('.toast');el.textContent=message;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2600)}
  async function copy(value) {
    try { if (!navigator.clipboard || !window.isSecureContext) throw new Error('fallback'); await navigator.clipboard.writeText(value); }
    catch (_) { const el=document.createElement('textarea');el.value=value;el.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}finally{el.remove()}if(!ok) throw new Error('copy failed'); }
  }
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click',async()=>{try{await copy(button.dataset.copy==='snippet'?snippet:bookmark);toast('已复制到剪贴板')}catch(_){toast('复制失败，请长按选择代码复制')}}));
})();
