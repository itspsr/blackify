const api = globalThis.browser || chrome;
const key = 'site:' + location.hostname;
const media = matchMedia('(prefers-color-scheme: dark)');
const style = document.createElement('style');
let tab, saved = {};
function render() {
  const css = stylesheet(resolveTheme(saved.global,saved[key],tab),media.matches);
  if (!css) return style.remove();
  style.textContent = css;
  if (!style.isConnected && document.documentElement) document.documentElement.append(style);
}
async function refresh() {
  saved = await api.storage.local.get(['global',key]);
  render();
}
api.runtime.onMessage.addListener((msg, sender, reply)=>{
  if (msg.type !== 'blackify') return;
  if ('profile' in msg) { tab=msg.profile; render(); }
  reply({tab, key});
});
api.storage.onChanged.addListener(refresh);
media.addEventListener('change',render);
addEventListener('pageshow',refresh);
document.addEventListener('DOMContentLoaded',render,{once:true});
refresh();
