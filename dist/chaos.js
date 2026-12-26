function chaosLink(){
 return B('办公室生存游戏 · 2 分钟','Corporate Chaos · 2 min','openChaos()','primary','spark')
}
function openChaos(caseId){
 if(active)return
 showStudio(5,B('返回首页','Home','go(0)')+B('学习中心','Learning hub','learn()')+
 '<iframe id="chaos" title="Corporate Chaos · 办公室生存游戏" allow="microphone" style="border:0;width:100%;height:78dvh;display:block;margin-top:12px;border-radius:20px"></iframe>')
 window.chaosHost={
   profile:me,caseId,persist,
   data:db.chaos??={history:[],saved:[]},
   chinese:()=>lang!=='en',
   toggle:()=>setLanguage({dataset:{language:lang==='en'?'zh':'en'}}),
   log:(r,title)=>db.log.unshift({chaos:r.id,title,t:r.time,answers:[r.draft]}),
   note(text,title){
     if(!db.notes.some(n=>n.text===text))db.notes.unshift({text,title:'Corporate Chaos · '+title,type:1,t:Date.now()})
   }
 }
 $('#chaos').srcdoc=chaosDocument
}
const chaosDocument=String.raw`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Corporate Chaos · Sayfolio</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f5fb;color:#23213c;font:16px/1.55 system-ui}main{max-width:1080px;margin:auto;padding:20px}header,.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{margin-bottom:20px}strong{margin-right:auto}button,textarea{font:inherit;border:1px solid #dedbe9;background:white;border-radius:13px;color:inherit;padding:9px 14px}button{cursor:pointer;font-size:14px;font-weight:600}button:hover,.on{background:#eee9ff;color:#5931cc;border-color:#967de5}.primary{background:#6845db;color:white}section,aside,article{background:white;border-radius:21px;padding:22px;border:1px solid #e6e3f0;margin-bottom:16px}article{background:#f6f5fb;border:none;padding:15px;overflow-wrap:anywhere}h1,h2,h3,p{margin:0 0 12px}h1{font-size:clamp(29px,5vw,48px);letter-spacing:-.05em;line-height:1.15}small,summary{color:#675d82}summary{cursor:pointer;margin:12px 0}.hero{background:#272345;color:white;position:relative;overflow:hidden;padding:28px}.hero:after{content:'✳';position:absolute;right:-20px;top:-85px;color:#b29bff33;font-size:280px;pointer-events:none}.hero b{color:#bff3a4;font-size:12px;letter-spacing:2px}.hero p{color:#ddd6fc}.grid{display:grid;grid-template-columns:1fr 310px;gap:18px}aside{align-self:start}i{display:grid;place-items:center;width:45px;height:45px;border-radius:50%;background:#dfd7ff;color:#4828a1;font-style:normal;font-weight:bold}textarea{width:100%;min-height:130px;margin-bottom:10px;resize:vertical}meter{width:100%;accent-color:#6745db}progress{width:100%;height:8px;accent-color:#6845db;margin-bottom:12px}em{color:#6745db;animation:pop .5s;display:inline-block}@keyframes pop{from{transform:translateY(9px);opacity:0}}label{display:block;margin:10px 0}details{margin-top:12px}nav{display:flex;gap:7px;overflow:auto;padding-bottom:15px}nav button{white-space:nowrap}a{color:#6745db}#result{animation:pop .35s}small{display:block}button:disabled{opacity:.55} @media(max-width:760px){.grid{display:flex;flex-direction:column;gap:0}aside{width:100%}main{padding:12px}section,.hero{padding:17px}header{font-size:14px}}
</style>
<main><header><strong>Northline</strong><a id=back href=index.html hidden>← Sayfolio</a><button id=lang></button><button id=library></button></header><section class=hero><b>● NORTHLINE &nbsp; / &nbsp; QUICK CHALLENGE</b><h1>Corporate Chaos</h1><p id=sub></p></section><nav></nav><div class=grid><div id=work></div><aside></aside></div></main>
<script>
const cases=[
{
title:'Friday at 4:59|周五下班前一分钟',who:'Ava Reed · Client',time:'FRI 16:59 · Chat',
msg:'The dashboard says revenue is down 40%. Our board meets in 20 minutes. Can we quote that number? Your manager is offline and Sam is packing up.|营收看板显示下降了 40%，董事会还有 20 分钟开始。能引用这个数字吗？经理离线，同事也准备走了。',
hint:'What must the client avoid doing? Who can verify the figure before the meeting?|客户要避免什么？谁能在会前核实数据？',
checks:['Flagged the figure as unverified|提醒数据尚未核实','Named a verifier or handover|指定核实人或交接对象','Gave an update time|约定反馈时间'],
reply:['I’ll hold the slide. See you at the checkpoint.|我先撤下这页，等你的更新。','The slide is still in the deck. Is anyone checking it?|这页还在，究竟谁在核实？'],
later:'An explicit handover keeps the holiday support queue moving. Silence can turn a data issue into a board correction.|明确交接能让假期值班继续处理。沉默可能导致事后向董事会更正。',
versions:['Please hold off on quoting that figure. Sam will check the source and I’ll update you by 5:10.','I know you’re short on time. Could you use the last verified report while Sam checks this figure? I’ll call at 5:10.','Leave the unverified figure out of the board pack. I’ll coordinate with the duty analyst and confirm our position by 5:10.'],
phrase:'hold off on + -ing|暂缓做某事',award:'Professional Firefighter',tags:/data|report|analyst/i},
{
title:'Invisible work|功劳消失了',who:'Eli Park · Colleague',time:'MON 10:15 · Town hall',
msg:'“Here’s the workflow I launched.” Eli clicks through the automation you built over three weeks. The director asks who can explain the design.|同事展示你花三周搭建的自动化流程，只字未提你的贡献。总监问谁能解释设计。',
hint:'Name your contribution, leave room for Eli and offer a concrete demonstration.|说清个人贡献，给同事留余地，主动展示。',
checks:['Named what I built|说明我做了什么','Credited the rollout|认可上线工作','Offered a demo or evidence|提出演示或证据'],
reply:['Director: Great, take us through your design.|总监请你介绍设计。','Director: I’ll send the design questions to Eli, then.|总监打算把设计问题发给同事。'],
later:'A clear record of contributions helps at review time. A public accusation may make future collaboration harder.|贡献记录有利于绩效评估，当众指责可能影响合作。',
versions:['I built the routing logic. Eli led the rollout. I can show you how the checks work.','Thanks for covering the rollout, Eli. Could I add a quick demo of the routing logic I built?','Eli managed adoption and I designed the workflow. Let me show you where we removed a manual check.'],
phrase:'Could I add a quick demo of …?|我能补充演示一下……吗？',award:'Visibility Pro',tags:/automation|engineer/i},
{
title:'The empty chair|经理突然离职',who:'Nia Bell · Director',time:'TUE 09:00 · Email',
msg:'Your manager leaves on Friday. Can you take over both launches until we find a replacement? We haven’t decided who signs off changes.|经理周五离职。找到接替者之前你能负责两项上线吗？变更审批人还没定。',
hint:'Separate delivery from approval. When does interim cover end?|区分交付与审批，临时接手到什么时候？',
checks:['Defined interim scope|界定临时职责','Clarified sign-off authority|明确审批权','Set a review date|约定复盘日期'],
reply:['I’ll sign off changes. Let’s review the arrangement in two weeks.|我来审批，两周后复盘。','Thanks. I’ve forwarded both project inboxes to you.|谢谢，两个项目的邮件都转给你了。'],
later:'A review date creates a chance to formalise the role. Open-ended cover may become permanent unpaid work.|复盘能推动职责正式化，无期限代班可能变成长期额外工作。',
versions:['I can coordinate both launches for two weeks. Can you approve changes until we review this on the 15th?','I’d like to keep both teams moving. Could I coordinate delivery while you handle approvals until our review on the 15th?','I propose a two-week transition. I’ll own delivery, you retain sign-off, and we’ll review capacity on the 15th.'],
phrase:'Who retains sign-off on …?|谁保留……的最终审批权？',award:'Acting Lead',tags:/lead|manager/i},
{
title:'One tiny change|需求又变了',who:'Mira Cole · Sponsor',time:'WED 14:32 · Chat',
msg:'Quick call? Just two more filters today. This is the fourth revision. Testing starts tomorrow and your other release is already slipping.|今天再加两个筛选器，能马上通话吗？这是第四次改动，明天要测试，另一个版本也已延期。',
hint:'Show the cost of the change and let the sponsor choose what moves.|说明改动成本，让负责人决定推迟什么。',
checks:['Acknowledged the request|回应需求','Explained the delivery impact|说明交付影响','Requested a priority decision|请对方决定优先级'],
reply:['Keep testing on track. The filters can wait until Monday.|按时测试，筛选器等周一。','Perfect. I’ll tell the team both releases are still on schedule.|太好了，我会说两个版本都能按时上线。'],
later:'A written trade-off protects delivery. Quietly absorbing work can turn every request into a “tiny change”.|记录取舍有助于按时交付，默默加班只会让每次改动都显得很小。',
versions:['I can add the filters, but testing would move to Friday. Which should take priority?','I see why those filters would help. Could we schedule them for Monday so we keep tomorrow’s testing slot?','We can protect the release or expand scope today. I recommend keeping the test date. Can you confirm that priority?'],
phrase:'Which should take priority?|哪一项应该优先？',award:'Boundary Setting Expert',tags:/product|project|delivery/i},
{
title:'Three percent|加薪谈判',who:'Leo West · Manager',time:'THU 11:30 · Review',
msg:'We can offer 3%. Does that work? You took over two releases and saved the team 12 hours a week. Your target is 8%.|经理提出加薪 3%。你接手了两次上线，每周为团队节省 12 小时，目标是 8%。',
hint:'Connect evidence to an ask. What happens if the budget is fixed?|用证据支持诉求，预算固定时如何跟进？',
checks:['Quantified impact|量化贡献','Made a specific ask|明确提出目标','Proposed a next step|提出后续安排'],
reply:['I can take that case to finance. Let’s meet next week.|我可以提交财务讨论，下周再谈。','I’ll leave the standard offer on file for now.|目前我先保留标准方案。'],
later:'A scheduled review keeps negotiations open. A vague objection can leave the original offer unchanged.|约好复盘能继续谈判，模糊反对可能维持原报价。',
versions:['I’ve saved the team 12 hours a week. Could we discuss 8% and revisit this next week?','I appreciate the offer. Given the two releases and 12 hours saved weekly, could we explore 8% or agree a review date?','My remit now covers two releases and the team saves 12 hours weekly. I propose 8%. Can we confirm the approval path by Friday?'],
phrase:'Given the expanded scope of my role, …|考虑到我的职责扩大了……',award:'Master Negotiator',tags:/senior|director/i}]
const el=s=>document.querySelector(s), key='chaos.v1', studio=true
let data={history:[],saved:[],zh:true},profile={},rec,id=0,draft='',flags=[],review=null
const host=parent.chaosHost
profile=host.profile
data=host.data
data.zh=host.chinese()
const recommended=cases.findIndex(c=>c.tags.test([profile.title,profile.jobs?.[profile.job]?.name,profile.projects?.find(p=>p.id===profile.selected)?.name].join(' ')))
id=host.caseId??Math.max(0,recommended)
const T=s=>s.split('|')[data.zh?1:0]||s.split('|')[0],safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const stats=['Reputation|职业声誉','Manager trust|经理信任','Relationships|同事关系','Business impact|业务影响','Authority|决策权','Work-life balance|工作生活平衡','Stress|压力']
const effects=[[2,1,1,2,0,0,0],[1,2,1,2,2,0,0],[1,1,0,1,1,2,-2],[0,1,1,1,0,-6,6],[-2,-1,-5,0,-1,0,2]]
const start=[50,50,50,50,50,50,30]
function assess(before,f){
 const count=f.slice(0,3).filter(Boolean).length
 const after=before.map((v,j)=>Math.min(100,Math.max(0,v+effects.reduce((n,a,i)=>n+(f[i]?1:i<3?-1:0)*a[j],0))))
 return {after,count,ok:count===3&&!f[4],delta:after.map((v,j)=>v-before[j])}
}
function persist(){host.persist()}
function stop(){if(rec){rec.onresult=null;rec.abort();rec=null}}
function play(i){stop();id=i;draft='';flags=[];review=null;draw();scrollTo(0,0)}
function speech(){
 if(rec){stop();draw();return}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!R)return alert(T('Use keyboard dictation or type here.|请使用键盘听写或打字。'))
 const r=rec=new R();r.lang='en-US'
 r.onresult=e=>{draft=(draft+' '+e.results[0][0].transcript).trim();el('textarea').value=draft}
 r.onend=()=>{if(rec===r){rec=null;el('#mic').textContent=T('Speak|说英语')}}
 r.onerror=()=>alert(T('Speech unavailable. Please type.|语音不可用，请打字。'))
 try{r.start();el('#mic').textContent=T('Stop|停止')}catch{stop();draw()}
}
function submit(){
 stop();if(!/[a-z]/i.test(draft))return alert(T('Write a reply in English.|请先用英语回复。'))
 const before=data.history[0]?.after||start
 review={id,draft,flags:[...flags],...assess(before,flags),time:Date.now()}
 data.history.unshift(review);host.log(review,T(cases[id].title));persist();draw();el('#result').scrollIntoView()
}
function save(i){
 const c=cases[id],text=i===3?c.phrase.split('|')[0]:c.versions[i]
 host.note(text,T(c.title))
 if(!data.saved.includes(text))data.saved.unshift(text);persist();draw()
}
function fix(s){return s.trim().replace(/\bi\b/g,'I').replace(/\bI am agree\b/gi,'I agree').replace(/\bdiscuss about\b/gi,'discuss').replace(/\bcan able to\b/gi,'can').replace(/\bI has\b/gi,'I have').replace(/\b(can|could|will) to /gi,'$1 ').replace(/^[a-z]/,x=>x.toUpperCase())}
function feedback(c,r){
 const v=fix(r.draft),f=r.flags
 return '<div id=result><article><b>'+c.who+'</b><p>'+T(c.reply[r.ok?0:1])+'</p>'+T(c.later)+'</article>'+
 (r.ok&&!f[3]?'<h3>🏆 '+c.award+'</h3>':'')+
 '<h3>'+T('Language|语言反馈')+'</h3><b>'+T('Your reply|你的原话')+'</b><article>'+safe(r.draft)+'</article>'+
 T('Grammar · limited local rules|语法 · 有限本地规则')+'<article>'+safe(v)+(v===r.draft?T(' — No rule matched. Check manually.|（未匹配规则，请自行核对）'):'')+'</article>'+
 T('Natural phrasing · Try|自然表达 · 试试')+' <b>'+T(c.phrase)+'</b><p>'+T('Tone · |语气 · ')+T(f[4]?'Replace blame with an observable fact.|将指责换成可观察的事实。':'Compare your opening with the diplomatic example.|对照高情商版本的开场。')+'</p>'+
 '<h3>'+T('Judgement|沟通策略')+'</h3>EQ · '+T(f[4]?'Repair trust before negotiating.|先修复信任再谈条件。':'Check whether the other person feels heard.|检查是否回应了对方的顾虑。')+'<p>'+T('Strategy|策略')+' · '+r.count+'/3 '+c.checks.filter((_,i)=>!f[i]).map(T).join(' · ')+(f[3]?T(' · Your calendar has filed a complaint.| · 你的日历已提出抗议。'):'')+'</p>'+
 stats.map((s,i)=>T(s)+' '+signed(r.delta[i])).join(' · ')+
 '<h3>'+T('Compare & replay|对照练习')+'</h3>'+[...c.versions,c.phrase.split('|')[0]].map((x,i)=>'<article><b>'+T(['Professional|专业版','High EQ|高情商版','Executive|管理层版','Reusable phrase|可复用表达'][i])+'</b><p>'+x+'</p><small>'+T(['States the action plainly.|直接说明行动。','Acknowledges the other person’s needs before asking.|先回应对方需求，再提出请求。','Makes the decision and next step explicit.|明确决策与下一步。',c.phrase][i])+'</small><button onclick="save('+i+')" '+(data.saved.includes(x)?'disabled>✓': '>'+T('Save|收藏'))+'</button></article>').join('')+
 '<button onclick="play(id)">'+T('Replay|重玩')+'</button> <button class=primary onclick="play((id+1)%5)">'+T('Next case →|下一关 →')+'</button></div>'
}
function signed(n){return n>0?'+'+n:String(n)}
function draw(){
 document.documentElement.lang=data.zh?"zh-CN":"en"
 const c=cases[id],r=review
 el('#back').hidden=true
 el('#lang').textContent=data.zh?'English':'中文'
 el('#library').textContent=T('Notebook|收藏夹')+' · '+data.saved.length
 el('#sub').textContent=T('Office survival simulator · One message, two minutes.|办公室生存模拟器 · 两分钟，处理一条棘手消息。')
 el('nav').innerHTML=cases.map((x,i)=>'<button class="'+(id===i?'on':'')+'" onclick="play('+i+')">'+(recommended===i?'★ ':'')+'0'+(i+1)+' '+T(x.title)+'</button>').join('')
 const labels=[...c.checks,'Promised extra hours|承诺额外加班','Blamed someone personally|直接指责他人']
 el('#work').innerHTML='<section><small>'+c.time+'</small><h2>'+T(c.title)+'</h2><article><div class=row><i>'+c.who.split(' ').slice(0,2).map(x=>x[0]).join('')+'</i><b>'+c.who+'</b></div><p>'+c.msg.split('|')[0]+'</p>'+(data.zh?'<small>'+T(c.msg)+'</small>':'')+'</article>'+
 (r?feedback(c,r):'<details><summary>'+T('Think first · Hint|想一想 · 查看提示')+'</summary>'+T(c.hint)+'</details><textarea aria-label="English reply · 英文回复" placeholder="Write back in English…" oninput="draft=this.value">'+safe(draft)+'</textarea><button id=mic onclick="speech()">'+T('Speak|说英语')+'</button><small>'+T('Browser dictation may send audio to its provider. Use fictional details.|浏览器听写可能将音频发送给服务商，请只用虚构信息。')+'</small><h3>'+T('What did your reply do?|你的回复做到了哪些？')+'</h3><small>'+T('Self-assessment drives the simulation. No AI grading.|按实际回复自评，勾选结果决定剧情，无 AI 评分。')+'</small>'+labels.map((x,i)=>'<label><input type=checkbox '+(flags[i]?'checked':'')+' onchange="flags['+i+']=this.checked"> '+T(x)+'</label>').join('')+'<button class=primary onclick="submitReply()">'+T('Send & see consequences →|发送并查看后果 →')+'</button>')+'</section>'
 const latest=data.history[0]
 el('aside').innerHTML='<h3>'+T('Career snapshot|职业状态')+'</h3>'+stats.map((s,i)=>{let n=(latest?.after||start)[i];return '<div class=row><strong>'+T(s)+'</strong>'+n+(r===latest&&r?' <em>'+signed(r.delta[i])+'</em>':'')+'</div><progress max=100 value='+n+'></progress>'}).join('')+
 '<details><summary>'+T('Scoring rules|计分规则')+'</summary><small>'+T('In dashboard order. Missing any of the first three reverses its points. Last two apply only if checked. All three and no blame unlock a positive reply. Replays count.|按上方指标顺序。前三项未选则反向计分，后两项仅勾选时生效。前三项全选且未指责他人会获得积极回应。重玩计分。')+'</small>'+effects.map((a,i)=>'<p>'+T(labels[i])+'<br>'+a.map(signed).join(' / ')+'</p>').join('')+'</details><details id=book><summary>'+T('Notebook|收藏夹')+'</summary>'+data.saved.map(x=>'<article>'+safe(x)+'</article>').join('')+'</details><h3>'+T('History|历史记录')+'</h3>'+data.history.map((x,i)=>'<details><summary>'+T(cases[x.id].title)+' · '+x.count+'/3</summary>'+new Date(x.time).toLocaleString()+'<article>'+safe(x.draft)+'</article><button onclick="play('+x.id+')">'+T('Replay|重玩')+'</button></details>').join('')
}
const submitReply=submit
window.syncLanguage=()=>{stop();data.zh=host.chinese();draw()}
el('#lang').onclick=()=>{stop();host.toggle()}
el('#library').onclick=()=>{el('#book').open=true;el('#book').scrollIntoView()}
draw()
</script>
`
