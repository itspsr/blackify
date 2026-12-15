const palettes = {
  AMOLED:['#000000','#eeeeef','#bea6ff'],
  Midnight:['#0d1117','#e6edf3','#79c0ff'],
  Ocean:['#061b2c','#d5f5ff','#68e4ee'],
  Graphite:['#202124','#f1f3f4','#a8c7fa'],
  Sepia:['#241c15','#ffeaca','#ffc87c'],
  Forest:['#091c16','#dcf4df','#76edb7'],
  Plum:['#211022','#ffe3f6','#ff99d9'],
  Terminal:['#000000','#83ff99','#bbffdf'],
  Contrast:['#000000','#ffffff','#ffff00'],
  Ember:['#200f0c','#ffe3da','#ff9775']
};
const defaults = {enabled:false, theme:'AMOLED', dim:100, system:false};
function resolveTheme(global, site, tab) {
  return {...defaults,...(tab ?? site ?? global)};
}
function stylesheet(p, dark) {
  if (!p.enabled || (p.system && !dark)) return '';
  const colors = palettes[p.theme] || [p.bg,p.fg,p.link];
  if (!Array.isArray(colors) || !colors.every(x=>/^#[a-f0-9]{6}$/i.test(x))) return '';
  const [bg,fg,link] = colors;
  return `@media screen {
    :root {color-scheme:dark!important;accent-color:${link}!important}
    html:root,html:root body,html:root body :where(*:not(img,video,canvas,svg,svg *,picture,iframe)) {
      background-color:${bg}!important;color:${fg}!important;
      border-color:color-mix(in srgb,${fg} 27%,${bg})!important;
      text-shadow:none!important
    }
    html:root body :is(a:any-link,a:any-link *,button,[role=button],button *) {color:${link}!important}
    html:root body :is(input,textarea,button,select,pre,dialog) {
      background-color:color-mix(in srgb,${fg} 8%,${bg})!important
    }
    html:root body :focus-visible {outline:2px solid ${link}!important}
    html:root body ::selection {background:${link}!important;color:${bg}!important}
    ${p.dim<100 ? 'html:root body img {filter:brightness('+Math.max(20,Number(p.dim))+'%)!important}' : ''}
  }`;
}
