/* Pocket Inspector loader — Eruda 3.4.3, MIT. */
(function () {
  'use strict';
  if (window.__pocketInspectorLoading) return;
  if (window.eruda && window.__pocketInspectorReady) { window.eruda.show(); return; }
  window.__pocketInspectorLoading = true;
  var current = document.currentScript;
  var base = current && current.src ? new URL('.', current.src).href : 'https://5849mog.github.io/fuzzy-octo-system/';
  function init() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', init, { once: true }); return; }
    try {
      if (!window.eruda) throw new Error('Eruda unavailable');
      window.eruda.init();
      window.__pocketInspectorReady = true;
      window.__pocketInspectorLoading = false;
      window.eruda.show();
      window.dispatchEvent(new Event('pocket-inspector-ready'));
    } catch (error) {
      window.__pocketInspectorLoading = false;
      console.error('[Pocket Inspector] 初始化失败:', error);
      window.dispatchEvent(new Event('pocket-inspector-error'));
    }
  }
  if (window.eruda) { init(); return; }
  var script = document.createElement('script');
  script.src = new URL('eruda.min.js', base).href;
  script.onload = init;
  script.onerror = function () {
    window.__pocketInspectorLoading = false;
    console.error('[Pocket Inspector] 无法加载工具，请检查网络或网站的内容安全策略。');
    window.dispatchEvent(new Event('pocket-inspector-error'));
  };
  (document.head || document.documentElement).appendChild(script);
})();
