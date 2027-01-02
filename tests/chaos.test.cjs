const vm=require('node:vm'),assert=require('node:assert')
const elements={},localStorage={}
const document={documentElement:{},querySelector:s=>elements[s]??={scrollIntoView(){}}}
const db={notes:[],log:[]},parent={db},frame={}
const app={window:parent,db,me:{title:'Analyst'},lang:'zh',active:false,showStudio(){},B(){},$:()=>frame,persist(){localStorage.sayfolioTeamV1=JSON.stringify(db)},setLanguage(b){app.lang=b.dataset.language;parent.syncLanguage()}}
vm.runInNewContext(require('fs').readFileSync('dist/chaos.js','utf8')+';openChaos()',app)
assert(frame.srcdoc.includes('Corporate Chaos'))
vm.runInNewContext(frame.srcdoc.split('<script>')[1].split('</script>')[0]+`
for(let i=0;i<5;i++){
 play(i); draft='i can to discuss about this <script>';flags=[true,true,true]
 el('#lang').onclick();assert(el("#work").innerHTML.includes("discuss about"));submitReply();assert(review.ok);assert(el('#work').innerHTML.includes('I can discuss this &lt;script&gt;'))
 save(0);save(0);play(i);draft="No";flags=[false,false,false,true,true];submitReply();assert(!review.ok)
}
assert.equal(JSON.parse(localStorage.sayfolioTeamV1).chaos.history.length,10)
assert.equal(JSON.parse(localStorage.sayfolioTeamV1).notes.length,5)
assert.equal(data.saved.length,5)
`,{parent,window:parent,document,location:{search:'?studio=1'},localStorage,assert,scrollTo(){}})

assert.equal(db.log.length,10); assert.equal(db.log[0].chaos,4);app.openChaos(3);assert.equal(parent.chaosHost.caseId,3)
