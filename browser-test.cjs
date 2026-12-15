const {chromium}=require('playwright');
const path=require('node:path').resolve('chromium');
const id=require('node:crypto').createHash('sha256').update(path).digest('hex').slice(0,32)
  .replace(/./g,x=>String.fromCharCode(97+parseInt(x,16)));
(async()=>{
  const ctx=await chromium.launchPersistentContext('',{
    channel:'chromium',headless:true,
    args:['--disable-extensions-except='+path,'--load-extension='+path]
  });
  try {
    console.log('Chromium',ctx.browser()?.version(),id);
    const page=await ctx.newPage();
    await page.route('http://blackify.test/**',r=>r.fulfill({contentType:'text/html',body:'<body style="background:white"><p>Blackify</p><a href="/">Link</a></body>'}));
    await page.goto('http://blackify.test/');
    const popup=await ctx.newPage();
    await popup.goto('chrome-extension://'+id+'/popup.html');
    const color=async expected=>page.waitForFunction(c=>getComputedStyle(document.body).backgroundColor===c,expected,{timeout:6000});
    await color('rgb(255, 255, 255)');
    await popup.evaluate(()=>chrome.storage.local.set({global:{enabled:true,theme:'AMOLED'}}));
    await color('rgb(0, 0, 0)');
    await popup.evaluate(()=>chrome.storage.local.set({'site:blackify.test':{enabled:true,theme:'Ocean'}}));
    await color('rgb(6, 27, 44)');
    await popup.evaluate(()=>chrome.storage.local.clear());
    await color('rgb(255, 255, 255)');
    console.log('PASS: default, AMOLED, site override and restore');
  } finally { await ctx.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
