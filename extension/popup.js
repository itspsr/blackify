const api = globalThis.browser || chrome;
const $ = selector=>document.querySelector(selector);
const scope = $('#scope');
const fields = ['bg','fg','link'];
let data, key, id, tab, profile;
const send = extra=>api.tabs.sendMessage(id,{type:'blackify',...extra});
function fail(){
  $('fieldset').disabled=true;
  $('#host').textContent='Open a regular website, allow site access and refresh the page.';
}
function draw(){
  const colors=palettes[profile.theme] || fields.map(k=>profile[k]);
  fields.forEach((k,i)=>$('#'+k).value=colors[i]);
  for (const k of ['enabled','system']) $('#'+k).checked=profile[k];
  $('#dim').value=profile.dim;
  $('output').textContent=profile.dim+'%';
  $('#sample').style.background=colors[0];
  $('#sample').style.color=colors[1];
  $('u').style.color=colors[2];
  for(const b of $('#grid').children) b.setAttribute('aria-pressed',b.textContent===profile.theme);
  $('#reset').textContent=scope.value==='global'?'Restore defaults':'Remove override';
  $('footer').textContent='Active settings • '+(tab?'This tab':data[key]?'This website':'All websites');
}
function load(){
  profile=resolveTheme(data.global,scope.value==='global'?null:data[key],scope.value==='tab'?tab:null);
  draw();
}
async function save(reset=false){
  const value=reset?null:{...profile};
  try {
    if(scope.value==='tab'){
      tab=value;
      await send({profile:value});
    }else{
      const name=scope.value==='global'?'global':key;
      data[name]=value;
      if(reset) await api.storage.local.remove(name);
      else await api.storage.local.set({[name]:value});
    }
    if(reset) load();
    else draw();
  } catch { fail(); }
}
async function start(){
  [{id}]=await api.tabs.query({active:true,currentWindow:true});
  ({key,tab}=await send({}));
  data=await api.storage.local.get(['global',key]);
  $('#host').textContent=key.slice(5);
  scope.value=tab?'tab':data[key]?'site':'global';
  scope.onchange=load;
  for(const [name,colors] of Object.entries(palettes)){
    const b=document.createElement('button');
    b.textContent=name;
    b.style.borderLeft='5px solid '+colors[2];
    b.onclick=()=>{profile.theme=name;profile.enabled=true;save()};
    $('#grid').append(b);
  }
  for(const k of fields) $('#'+k).onchange=()=>{
    for(const f of fields) profile[f]=$('#'+f).value;
    profile.theme='Custom';
    profile.enabled=true;
    save();
  };
  for(const k of ['system','enabled']) $('#'+k).onchange=e=>{profile[k]=e.target.checked;save()};
  $('#dim').oninput=e=>$('output').textContent=e.target.value+'%';
  $('#dim').onchange=e=>{profile.dim=Number(e.target.value);save()};
  $('#reset').onclick=()=>save(true);
  load();
  $('fieldset').disabled=false;
}
start().catch(fail);
