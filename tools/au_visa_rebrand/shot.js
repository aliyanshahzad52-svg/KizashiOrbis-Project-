const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:400},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/contact.html');await p.waitForTimeout(400);
for(const id of ['n1','n2','addr']) await (await p.$('#'+id)).screenshot({path:id+'.png',omitBackground:true});
await b.close();})();
