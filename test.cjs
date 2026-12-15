const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=name=>fs.readFileSync('extension/'+name,'utf8');
const m=JSON.parse(read('manifest.json'));
for(const file of [...m.content_scripts[0].js,'popup.js']) new vm.Script(read(file));
for(const file of [m.action.default_popup,m.action.default_icon,'popup.css']) assert(read(file));
const {palettes,resolveTheme,stylesheet}=vm.runInNewContext(read('theme.js')+';({palettes,resolveTheme,stylesheet})');
assert.equal(stylesheet(resolveTheme(),true),'');
for(const [theme,[color]] of Object.entries(palettes)){
  const p={theme,enabled:true,dim:60,system:true};
  assert.equal(stylesheet(p,false),'');
  assert(stylesheet(p,true).includes(color));
  assert(stylesheet(p,true).includes('brightness(60%)'));
}
const site={enabled:false}, global={enabled:true}, tab={enabled:true,theme:'Ocean'};
assert.equal(resolveTheme(global,site,tab).theme,'Ocean');
assert.equal(resolveTheme(global,site,null).enabled,false);
assert.equal(resolveTheme(global,null,null).enabled,true);
assert.equal(stylesheet({enabled:true,theme:'Custom',bg:'invalid'},true),'');
console.log('Passed manifest resources, JS parsing, profiles, palettes, dimming and system mode');
