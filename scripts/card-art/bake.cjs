const {chromium}=require('playwright');
const C={red:['#d91f2c','#47060c'],orange:['#e0700f','#4a2003'],gold:['#d99a12','#4a2f02'],green:['#17904c','#04301a'],sky:['#1b93cc','#06304a'],blue:['#1f55d8','#061b45'],purple:['#8a35d8','#1f0547'],pink:['#e0245e','#470420'],ink:['#3a4152','#0b0d14']};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:500,height:700}});await p.goto('file://' + __dirname + '/card.html');await p.addStyleTag({content:'.c{background:transparent!important}.c img,rect[filter]{display:none}'});
for(const [k,[c,d]] of Object.entries(C))for(const small of [0,1]){await p.evaluate(o=>draw(o),{img:'',name:'',line:'',c,d,small});
if(small)await p.evaluate(()=>{document.querySelector('.c>div').style.display='none'});
await p.screenshot({path:`frames/${small?'edge':'frame'}-${k}.png`,omitBackground:true})}await b.close()})();
