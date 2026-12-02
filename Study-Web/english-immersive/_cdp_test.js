const fs = require('fs');

async function main() {
  const list = await (await fetch('http://127.0.0.1:9333/json/list')).json();
  const page = list.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve } = pending.get(msg.id);
      pending.delete(msg.id);
      resolve(msg);
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      errors.push(msg.params.exceptionDetails.text + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
    }
    if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
      errors.push('LOG ' + msg.params.entry.text);
    }
  };
  await new Promise(r => ws.onopen = r);
  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, { resolve });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) return 'EXC ' + JSON.stringify(r.result.exceptionDetails);
    return r.result?.result?.value;
  };

  await send('Runtime.enable');
  await send('Log.enable');
  await send('Page.enable');
  const url = 'file:///C:/Users/liyong/Desktop/11.24-英语阅读网站/Gemini/kaoyan-english2-immersive-v2/index.html';
  await send('Page.navigate', { url });
  await new Promise(r => setTimeout(r, 2500));

  console.log('TITLE', await evalJs('document.title'));
  console.log('YEARS', await evalJs("Array.from(document.getElementById('yearSelect').options).map(o=>o.value).join(',')"));
  console.log('STATE0', await evalJs('JSON.stringify({year:KaoyanApp.getState().year,section:KaoyanApp.getState().sectionId,mode:KaoyanApp.getState().mode})'));

  await evalJs("(()=>{const s=document.getElementById('yearSelect');s.value='2022';s.dispatchEvent(new Event('change',{bubbles:true}));})()");
  await new Promise(r => setTimeout(r, 800));
  await evalJs("document.querySelector('[data-app-mode=intensive]').click()");
  await new Promise(r => setTimeout(r, 1200));
  console.log('STATE1', await evalJs('JSON.stringify({year:KaoyanApp.getState().year,section:KaoyanApp.getState().sectionId,mode:KaoyanApp.getState().mode})'));
  console.log('LAB_CARDS', await evalJs("document.querySelectorAll('.lab-card').length"));
  console.log('VERB_CARDS', await evalJs("document.querySelectorAll('.verb-card').length"));
  console.log('EMPTY', await evalJs("(document.querySelector('.lab-empty')||{}).textContent||''"));
  console.log('FIRST_TRIM', await evalJs("(document.querySelector('.lab-trim')||{}).textContent||''"));
  console.log('ERRORS', JSON.stringify(errors.slice(0, 5)));
  process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
