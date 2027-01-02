me.practice??={};me.mode??='voice'
const trackQuestions=courseRows.map((rows,k)=>rows.map(([sec,q,model,z,e],idx)=>({id:'c'+k+'-'+idx,sec,q,model,z,e,k,idx,kind:'course'})))
trackQuestions[0].sort((a,b)=>parseInt(a.sec)-parseInt(b.sec))
const wordQuestions=lex.map((ws,i)=>ws.map((w,j)=>({kind:'word',id:'w'+i+'-'+j,model:w,i,j,z:meanings[i][j],e:w[0]+' · '+w.length+' letters'})))
const extraHints=[
['图表的日常功能','复数主语','逐步讲解的方向','顶部位置','引导视线','直接给操作指令'],
['去年已经结束','两份报表','起始值','变化量','包含范围','引出原因'],
['间接问句','单个决策人','职责对象','向人确认','澄清决策人','负责处理'],
['真实条件句','整个动作作主语','共同确定','完成期限','着手处理','延后'],
['由系统执行','每一封邮件','查找目标','转化结果','消除','每当'],
['情态动词','过去的先后顺序','时刻','具体某天早上','查看','再次尝试'],
['并列动词','被动语态','决定权归属','依靠','提出建议','最终决定权'],
['介意做某事','昨天','从一个团队开始','一段时长','描述事件','限定范围'],
['截至目前','昨天','等待对象','进展主题','提醒风险','影响'],
['促使某人做','已结束的经历','转岗起点','关注对象','识别问题','帮助某人做']]
const hintsEN=['routine function|plural subject|step-by-step guidance|page position|direct attention|give an instruction','finished year|two reports|starting value|amount of change|scope|cause','indirect question|one decision maker|responsibility|ask a person|remove ambiguity|take ownership','real condition|action as subject|shared choice|deadline|deal with|postpone','passive action|each email|search target|transformation|remove|every time','modal verb|earlier past event|clock time|specific morning|inspect|try again','parallel verbs|passive form|ownership|dependence|propose|decision authority','gerund|yesterday|starting point|duration|describe an event|restrict scope','up to now|yesterday|object of waiting|topic|draw attention|impact','motivation|finished role|starting point|attention|recognise|help someone act']
const labOld=exercises.map(x=>({...x,kind:'base',q:x.a[0],model:x.a[1],z:extraHints[x.i][x.j],e:hintsEN[x.i].split('|')[x.j]}))
const allLab=[...labOld,...trackQuestions.flat(),...wordQuestions.flat()]
const getMark=x=>x.kind==='base'?me.drills[x.id]:me.practice[x.id]?.mark
const trouble=()=>allLab.filter(x=>getMark(x)===-1)
const doneCount=list=>list.filter(x=>getMark(x)===1).length
const badge=(list)=>doneCount(list)+' / '+list.length
function labMenu(){
return '<div class=tiles>'+tracks.map(([z,e,n],i)=>'<button class=tile onclick="trackPage('+i+')"><i class=t'+(i%4)+'>'+icon(['book','talk','show','work','mic'][i])+'</i><b>'+bi(z,e)+'</b><small>'+badge(trackQuestions[i])+' · '+bi(['按语法书章节填空','把直译改成职场口语','向客户解释技术','回应冲突与压力','一个故事多次复用'][i],['By grammar topic','Rewrite an awkward line','Explain to a client','Respond under pressure','Reuse one story'][i])+'</small></button>').join('')+'<button class=tile onclick="studioTab=2;learn()"><i class=t1>'+icon('sound')+'</i><b>'+bi('504 看义说词','504 word recall')+'</b><small>'+badge(wordQuestions.flat())+' · 42 '+bi('组','sets')+'</small></button></div><div class=tabs>'+B('错题重练 · '+trouble().length,'Retry · '+trouble().length,'runDrills(3)','primary')+B('面试 50 题','50 interviews','limit=1;group=-1;term=&quot;&quot;;go(2)')+'</div>'+h('快速练习 · 60 题','Quick practice · 60 prompts')}
const topicTitles=[['时态与时间线','Time and tense'],['将来与情态','Future and modals'],['条件与被动','Conditions and passive voice'],['提问与动词搭配','Questions and verb patterns'],['名词、比较与语序','Nouns, comparisons and order'],['介词和短语动词','Prepositions and phrasal verbs']]
function trackPage(k){let [z,e,n]=tracks[k],list=trackQuestions[k]
showStudio(5,B('专项题库','Practice bank','drillHome()','text')+'<h1>'+bi(z,e)+'</h1>'+tiny(sources[n][0]+' · 原创练习，编号对应'+['练习','章节','目录主题','章节','素材卡'][k],sources[n][0]+' · Original drills keyed to '+['exercises','chapters','outline topics','chapters','cards'][k])+ref(n)+'<section class=card><div class=row><b>'+badge(list)+'</b>'+B('从未掌握处练','Continue','startTrack('+k+')','primary','mic')+'</div><progress max="'+list.length+'" value="'+doneCount(list)+'"></progress></section>'+list.map((x,pos)=>{let j=x.idx,ix=[0,11,21,28,34,42].indexOf(j);return (k===0&&ix>=0?h(...topicTitles[ix]):'')+'<button class="labrow" onclick="startTrack('+k+','+pos+')"><small>'+(getMark(x)===1?'✓ ':getMark(x)===-1?'↻ ':'')+['Ex. ','Ch. ','Ch. ','Ch. ','Card '][k]+x.sec+'</small><span>'+esc(x.q)+'</span></button>'}).join(''))}
let queueLab=[],labPos=0,labBack='',labWin=0,labWrong=[],labClip='',labAudio,labTimer,labMode=''
function beginLab(list,pos=0,back='drillHome()',mode=''){if(active)return;queueLab=list;labPos=pos;labBack=back;labMode=mode;labWin=0;labWrong=[];showLab()}
function startTrack(k,j){let l=trackQuestions[k];beginLab(l,j??Math.max(0,l.findIndex(x=>getMark(x)!==1)),'trackPage('+k+')')}
function runDrills(k,i=0){beginLab(k===3?trouble():labOld.filter(x=>k===4?x.i===i:x.k===k),0,k===4?'unit('+i+')':'drillHome()',k===4?'u'+i:'')}
function beginWords(dict=false){beginLab(wordQuestions[wordUnit],0,'studioTab=2;learn()',dict?'dict':'words')}
function modeBar(){return '<div data-original class="tabs modes">'+B('说出来','Speak','setAnswerMode(0)','soft','mic')+B('打字','Type','setAnswerMode(1)','soft','pen')+'</div>'}
function setAnswerMode(t){if(active)return;me.mode=t?'text':'voice';persist();syncMode()}
function syncMode(){let t=me.mode==='text';document.querySelectorAll('.modes button').forEach((el,j)=>{el.classList.toggle('on',j===+t);el.setAttribute('aria-pressed',j===+t)});for(let id of ['#labVoice','#rec','#status','#player'])if($(id))$(id).hidden=t;for(let id of ['#labText','#ans'])if($(id))$(id).hidden=!t}
function labNow(){return queueLab[labPos]}
function labSentence(x){return x.kind==='word'?x.model:x.q.includes('___')?x.q.replace('___',x.model).replace(/\s*\([^()]+\)$/,''):x.model}
function releaseLab(){if(labClip)URL.revokeObjectURL(labClip);labClip=''}
function showLab(){
if(active)return;releaseLab();let x=labNow(),back=B('返回','Back',labBack,'text')+B('专项题库','Practice bank','drillHome()','text')
if(!x){showStudio(5,back+'<section class=card>'+h(queueLab.length?'本轮掌握 '+labWin+' 题':'暂时没有错题',queueLab.length?'Got it · '+labWin:'No mistakes to review')+'<div class=tabs>'+(labWrong.length?B('重练本轮错题','Retry this round','beginLab(labWrong.slice(),0,labBack,labMode)','primary'):'')+(labMode.startsWith('u')?B('讲自己的项目','Describe your project',labBack+';document.querySelector(&quot;#applyWork&quot;).scrollIntoView()','primary'):'')+B('回到列表','Back to list',labBack)+'</div></section>');return}
let w=x.kind==='word',dict=labMode==='dict',open=x.kind==='course'&&x.k>0,guide=w?(dict?['听英文，拼读或写出单词','Listen and spell the word']:['根据中文说出英文单词','Say the English word for this meaning']):open?(x.k===1?['把下面的话改自然，保留原意','Say this naturally. Keep the meaning.']:['用一两句话回应，先讲重点','Respond in one or two sentences. Lead with the point.']):['说出缺失部分，或补全整句','Say the missing words or the full sentence']
let tag=w?'504 · '+(x.i+1):x.kind==='base'?bi(...drillLabels[x.k]):bi(...tracks[x.k])+' · '+x.sec
if(x.kind==='course'&&x.k===1&&[6,12,13,16,22,23].includes(x.idx))guide=['按提示换一种更具体的说法','Adapt this line to the situation']
let hint=w?bi('首字母 '+x.model[0].toUpperCase()+'，共 '+x.model.length+' 个字母',x.e):bi(x.z,x.e)
showStudio(5,back+'<section class="card lab"><div class=row><b class=tag>'+tag+'</b><small>'+(labPos+1)+' / '+queueLab.length+'</small></div><progress max="'+queueLab.length+'" value="'+labPos+'"></progress><p>'+bi(...guide)+'</p><h2>'+(dict?B('听单词','Play word','speak(labNow().model)','soft','sound'):esc(w?x.z:x.q))+'</h2><details><summary>'+bi('提示','Hint')+'</summary><div class=hint>'+hint+'</div></details><div id=labEntry>'+modeBar()+'<div id=labVoice>'+B('开始录音','Record','labRecord()','primary','mic')+'<p id=labStatus>'+bi('录完回听，再对照答案自评。录音不上传。','Record, replay and self-check. Audio stays on this device.')+'</p></div><form id=labText onsubmit="event.preventDefault();revealLab()"><textarea aria-label="回答 / Answer" placeholder="English…" required></textarea>'+B('核对答案','Check answer','revealLab()','primary')+'</form>'+B('不会，查看参考','Show reference','revealLab(true)','text')+'</div><div id=labResult></div></section>');syncMode()}
async function labRecord(){let el=$('#labVoice button'),status=$('#labStatus')
if(active){if(labAudio?.state==='recording')labAudio.stop();return}
window.speechSynthesis?.cancel();let stream;active=true;el.disabled=true
try{stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!el.isConnected){stream.getTracks().forEach(t=>t.stop());active=false;return}
let r=labAudio=new MediaRecorder(stream),parts=[];r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
r.onstop=()=>{clearTimeout(labTimer);stream.getTracks().forEach(t=>t.stop());active=false;releaseLab();el.innerHTML=bi('重新录音','Record again');el.className='primary';if(!parts.length){status.innerHTML=bi('没有录到声音，请重试或打字。','No recording. Retry or type.');return}
labClip=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));status.innerHTML='<audio controls src="'+labClip+'"></audio>'+B('对照答案','Compare','revealLab()','soft')}
r.start();labTimer=setTimeout(()=>{if(r.state==='recording')r.stop()},90000);el.className='rec';el.innerHTML=bi('停止录音','Stop');status.innerHTML=bi('正在录音 · 最长 90 秒','Recording · up to 90 seconds')
}catch{stream?.getTracks().forEach(t=>t.stop());active=false;status.innerHTML=bi('无法录音，请允许麦克风权限或切换打字。','Microphone unavailable. Allow access or switch to typing.')}finally{el.disabled=false}}
window.addEventListener('pagehide',()=>{if(labAudio?.state==='recording')labAudio.stop();releaseLab()})
function revealLab(skip=false){if(active)return;let x=labNow(),voice=me.mode==='voice',typed=$('#labText textarea').value.trim(),word=x.kind==='word',open=x.kind==='course'&&x.k>0
if(!skip&&!voice&&!typed){$('#labText textarea').focus();return}
let result=labSentence(x),matched=!skip&&!voice&&[x.model,result].some(v=>normalDrill(v)===normalDrill(typed)),pages=word?wordPages[x.i][x.j]:[]
if(!skip&&!voice&&!open&&!matched){if(x.kind==='base')me.drills[x.id]=-1;me.practice[x.id]={mark:-1}}
if(!skip&&!voice){me.practice[x.id]={...me.practice[x.id],text:typed};persist()}
$('#labEntry').hidden=true
$('#labResult').innerHTML=(!skip?(voice?'<audio controls src="'+labClip+'"></audio>':'<div class=note>'+esc(typed)+'</div>'):'')+'<div class=hint>'+tiny(matched?'✓ 与参考一致':open?'参考回应 · 说法可以不同':!voice&&!skip?'和目标表达不同 · 已加入错题，可自行改为已掌握':'参考答案',matched?'✓ Matches the reference':open?'Sample · other wording is fine':!voice&&!skip?'Different from target · saved for review. Override if valid.':'Reference')+'<h3>'+esc(result)+'</h3>'+ (word?esc(x.z)+' · 5th p.'+pages[0]+' / 6th p.'+pages[1]+'<div class=tabs>'+ref(4)+ref(5)+'</div>':x.kind==='base'?bi(x.a[3],x.a[4]):x.k===0?bi(...grammarNotes[x.idx]):bi(x.z,x.e))+'</div>'+B('听参考','Listen','speak(labSentence(labNow()))','text','sound')+'<p>'+bi(open?'检查意思、语气和具体行动。用自己的真实经历替换示例。':'回听或检查拼写，自己标记掌握程度。',open?'Check meaning, tone and action. Substitute your own facts.':'Replay or check spelling, then mark your progress.')+'</p><div class=tabs>'+(skip?'':B('已掌握','Got it','markLab(1)','primary'))+B('加入错题','Review later','markLab(-1)')+B('再试一次','Retry','showLab()','text')+'</div>'+ (word?B('用它造句','Write a sentence','studioTab=2;learn();word('+x.j+');document.querySelector(&quot;#word&quot;).scrollIntoView()','text'):'')+(x.kind==='course'&&x.k===4?B('编辑共用段落','Edit shared story','editCard('+(x.sec-1)+')','text'):'')}
function markLab(mark){let x=labNow();me.practice[x.id]={...me.practice[x.id],mark};if(x.kind==='base')me.drills[x.id]=mark;if(x.kind==='word'&&labMode==='dict')me.dictation[x.model]=mark===1
if(mark===1)labWin++;else labWrong.push(x);persist();labPos++;showLab()}
function interviewPlan(n,k){return '<details><summary>'+bi('提示 · 30 秒 / 60 秒','Hint · 30s / 60s')+'</summary><div class=hint>'+bi('30 秒 · 直接回答，再提供一个例子。','30s · Answer directly and give one example.')+'<p>'+esc(cues[n-1])+'</p>'+bi('60 秒 · 保留原话，补充你做的选择、原因和一个可核实的结果。简短事实题无需延长。','60s · Keep the same wording. Add one choice, reason and verified outcome. Keep factual answers short.')+'</div>'+B('练素材卡 '+(k+1),'Practise story '+(k+1),'startTrack(4,'+k+')')+'</details>'}

