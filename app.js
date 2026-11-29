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
  const form = document.querySelector('#address-form');
  const input = document.querySelector('#address');
  const frame = document.querySelector('#site-frame');
  const placeholder = document.querySelector('#frame-placeholder');
  const status = document.querySelector('#browser-status');
  const statusText = document.querySelector('#status-text');
  const domain = document.querySelector('#browser-domain');
  const reload = document.querySelector('#reload-page');
  const show = document.querySelector('#show-inspector');
  const external = document.querySelector('#open-external');
  let requested = false;
  let generation = 0;
  function setStatus(message, state = '') { status.dataset.state = state; statusText.textContent = message; }
  function normalizeAddress(value) {
    value = value.trim();
    if (!value) throw new Error('请输入网址。');
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = 'https://' + value;
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) throw new Error('请输入有效的 HTTP 或 HTTPS 网址。');
    return url;
  }
  function openPage(value) {
    let url;
    try { url = normalizeAddress(value); }
    catch (e) { setStatus(e.message === 'Invalid URL' ? '请输入有效的网址。' : e.message, 'error'); input.focus(); return; }
    generation++;
    requested = true;
    input.value = url.href;
    domain.textContent = url.host;
    external.href = url.href;
    external.removeAttribute('aria-disabled');
    external.removeAttribute('tabindex');
    reload.disabled = false;
    show.disabled = true;
    placeholder.hidden = true;
    frame.hidden = false;
    setStatus('正在打开网页；若网站禁止嵌入，预览可能留白。');
    frame.src = url.href;
  }
  function currentDocument(doc, serial) {
    try { return serial === generation && frame.contentDocument === doc; } catch (_) { return false; }
  }
  function attachInspector() {
    if (!requested) return;
    const serial = ++generation;
    let doc, win;
    try {
      win = frame.contentWindow;
      doc = frame.contentDocument;
      if (!doc || !doc.documentElement || win.location.origin !== location.origin) throw new Error('cross-origin');
    } catch (_) {
      show.disabled = true;
      setStatus('无法自动检查：网页跨域，或者网站阻止了嵌入。若预览空白，可尝试新窗口打开；有权限的网站可以使用下方接入代码。', 'limited');
      return;
    }
    show.disabled = false;
    if (win.__pocketInspectorReady && win.eruda) {
      setStatus('调试工具已连接 · 可在页面中使用 Console、Elements 和 Network。', 'ready');
      return;
    }
    if (win.__pocketInspectorLoading) {
      setStatus('网页已打开，正在载入调试工具…');
    } else {
      setStatus('网页已打开，正在自动载入调试工具…');
      const script = doc.createElement('script');
      script.src = embed;
      script.onerror = () => { if (currentDocument(doc, serial)) setStatus('网页已打开，但调试工具加载失败。网站的内容安全策略可能阻止了脚本。', 'error'); };
      (doc.head || doc.documentElement).appendChild(script);
    }
    const done = () => { if (currentDocument(doc, serial)) setStatus('调试工具已连接 · 可在页面中使用 Console、Elements 和 Network。', 'ready'); };
    const failed = () => { if (currentDocument(doc, serial)) setStatus('网页已打开，但调试工具初始化失败。请检查网站的内容安全策略。', 'error'); };
    win.addEventListener('pocket-inspector-ready', done, { once: true });
    win.addEventListener('pocket-inspector-error', failed, { once: true });
    window.setTimeout(() => {
      if (!currentDocument(doc, serial)) return;
      if (win.__pocketInspectorReady) done();
      else setStatus('网页已打开，但尚未连接调试工具；可能受到网站内容安全策略的限制。', 'limited');
    }, 8000);
  }
  frame.addEventListener('load', attachInspector);
  form.addEventListener('submit', e => { e.preventDefault(); openPage(input.value); });
  const demoURL = new URL('demo.html', base).href;
  for (const id of ['load-demo', 'empty-demo', 'nav-demo']) document.querySelector('#' + id).addEventListener('click', e => { e.preventDefault(); openPage(demoURL); document.querySelector('#inspector').scrollIntoView({ behavior: 'smooth' }); });
  reload.addEventListener('click', () => openPage(input.value));
  show.addEventListener('click', () => {
    try { if (frame.contentWindow.__pocketInspectorReady && frame.contentWindow.eruda) frame.contentWindow.eruda.show(); else attachInspector(); }
    catch (_) { setStatus('该页面不能被自动检查；请在有权限的网站中接入调试代码。', 'limited'); }
  });
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click',async()=>{try{await copy(button.dataset.copy==='snippet'?snippet:bookmark);toast('已复制到剪贴板')}catch(_){toast('复制失败，请长按选择代码复制')}}));
})();
