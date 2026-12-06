// A small browser ES module, with no imports or build step.
export function mountHanabi(container, {src = new URL('../works/hanabi/index.html', import.meta.url), background = 'transparent'} = {}) {
  const url = new URL(src, document.baseURI);
  if (!/^https?:$/.test(location.protocol) || !/^https?:$/.test(url.protocol)) {
    throw new Error('http-required');
  }
  url.searchParams.set('embed', '1');
  url.searchParams.set('background', background);
  url.searchParams.set('parentOrigin', location.origin);
  const frame = document.createElement('iframe');
  frame.title = '月渡川の花火演出';
  frame.tabIndex = -1;
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'display:block;width:100%;height:100%;border:0;pointer-events:none;background:transparent';
  let serial = 0, disposed = false, bootTimer, rejectBoot;
  const pending = new Map();
  function receive(e) {
    const msg = e.data;
    if (e.source !== frame.contentWindow || e.origin !== url.origin ||
        msg?.channel !== 'tsukiwatari/v1' || !pending.has(msg.id)) return;
    const {resolve, reject, timer} = pending.get(msg.id);
    pending.delete(msg.id); clearTimeout(timer);
    if (msg.ok === true) resolve(msg);
    else reject(new Error(msg.error || 'invalid-reply'));
  }
  function request(action, payload) {
    if (disposed) return Promise.reject(new Error('disposed'));
    const id = ++serial;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {pending.delete(id);reject(new Error('no-reply'));}, 5000);
      pending.set(id, {resolve, reject, timer});
      try {frame.contentWindow.postMessage({channel:'tsukiwatari/v1',id,action,payload},url.origin);}
      catch (e) {clearTimeout(timer);pending.delete(id);reject(e);}
    });
  }
  window.addEventListener('message', receive);
  const ready = new Promise((resolve,reject) => {
    rejectBoot = reject;
    bootTimer = setTimeout(() => reject(new Error('load-timeout')), 15000);
    frame.addEventListener('load', () => {
      clearTimeout(bootTimer);
      request('ready').then(resolve,reject);
    }, {once:true});
  });
  frame.src = url.href;
  container.append(frame);
  return {
    ready,
    launch: shot => ready.then(() => request('launch',shot)),
    playProgram: cues => ready.then(() => request('playProgram',cues)),
    stop: () => ready.then(() => request('stop')),
    destroy() {
      if (disposed) return;
      disposed = true;clearTimeout(bootTimer);rejectBoot(new Error('disposed'));
      window.removeEventListener('message',receive);
      for (const {reject,timer} of pending.values()) {clearTimeout(timer);reject(new Error('disposed'));}
      pending.clear();frame.remove();
    }
  };
}
