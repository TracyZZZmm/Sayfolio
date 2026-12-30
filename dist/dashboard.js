const pathsToLearn=[
 ['语法与介词','Grammar & prepositions',trackQuestions[0],'book',40],
 ...drillLabels.map(([z,e],k)=>[k===0?'基础语法':k===1?'介词搭配':z,k===0?'Grammar basics':k===1?'Preposition pairs':e,labOld.filter(x=>x.k===k),'pen',35]),
 ...tracks.slice(1).map(([z,e],i)=>[z,e,trackQuestions[i+1],['talk','work','show','mic'][i],i?80:55])
]
const focusSet=pathsToLearn.flatMap(a=>a[2])
const stats=list=>{
 const ok=doneCount(list),review=list.filter(x=>getMark(x)===-1).length
 return {ok,review,total:list.length,seen:ok+review,pct:Math.floor((ok+review)*1000/list.length)/10}
}
const timeFor=x=>x.kind==='word'?15:pathsToLearn.find(a=>a[2].includes(x))[4]
const estimate=list=>Math.ceil(list.reduce((t,x)=>t+timeFor(x),0)/60)
function nextSet(items){
 const fresh=items.filter(x=>!getMark(x)),repeat=items.filter(x=>getMark(x)===-1)
 return fresh.length?fresh.concat(repeat):repeat.length?repeat:items
}
function session(minutes=5,section=-1){
 let list=section===-2?trouble():nextSet(section===-1?focusSet:section===8?wordQuestions.flat():pathsToLearn[section][2])
 let batch=[],t=0
 for(const x of list){
  if(minutes&&t+timeFor(x)>minutes*60&&batch.length)break
  batch.push(x);t+=timeFor(x)
 }
 if(batch.length)beginLab(batch,0,'go('+page+')')
}
function progressRow([z,e,list,ic],i){
 const n=stats(list)
 return '<button class="courseLine" onclick="session(0,'+i+')"><i>'+icon(ic)+'</i><span>'+bi(z,e)+'<span class="meter"><em style="width:'+100*n.ok/n.total+'%"></em><em style="width:'+100*n.review/n.total+'%"></em></span></span><b>'+n.seen+' / '+n.total+'</b>'+icon('next')+'</button>'
}
function dashboard(full){
 const n=stats(focusSet),left=estimate(focusSet.filter(x=>!getMark(x)))
 const weak=pathsToLearn.map(([z,e,l])=>[z,e,stats(l).review]).sort((a,b)=>b[2]-a[2])[0]
 const reviews=trouble().length, fresh=focusSet.find(x=>!getMark(x)), next=fresh||focusSet.find(x=>getMark(x)===-1)||focusSet[0]
 const course=pathsToLearn.find(a=>a[2].includes(next))
 const title=next.k===0&&next.kind==='course'?topicTitles[[0,11,21,28,34,42].filter(i=>i<=courseRows[0].slice(0,coreCount).findIndex(a=>a[0]===next.sec)).length-1]:course
 const action=(ic,z,e,fn)=>'<button class="toolLine" onclick="'+fn+'">'+icon(ic)+bi(z,e)+icon('next')+'</button>'
 const heading=bi('我的学习进度','My Learning Progress')
 const status='<div class="summary"><div class="wheel" style="--pct:'+100*n.seen/n.total+'%"><b>'+n.pct+'%</b></div><div><b>'+n.seen+' / '+n.total+' '+bi('题已练','attempted')+'</b>'+tiny('首轮剩余约 '+left+' 分钟','~'+left+' min left on first pass')+'</div></div><div class="metrics">'+[[n.ok,'已掌握','Mastered'],[n.review,'待复习','Review'],[n.total-n.seen,'未练习','Unseen']].map(([v,z,e])=>'<div><b>'+v+'</b>'+bi(z,e)+'</div>').join('')+'</div>'
 const review=reviews?B('错题重练 · '+reviews,'Review mistakes · '+reviews,'session(0,-2)','sfReview','work'):''
 const panel='<section class="sfPanel"><div class="sfHead">'+(full?h('专项题库','Practice bank'):'<h2>'+heading+'</h2>'+B('详情','Details','go(4)','text','chart'))+'</div>'+status+review+(full?tiny('错题重练包含词汇。进度以本机当前标记为准，时间按题型估算。','Review includes vocabulary. Progress uses local marks. Times are estimates by exercise type.'):'')+'</section>'
 const tools='<section class="sfPanel">'+h('常用工具','Quick tools')+action('pen','只改语法','Grammar only','grammarBox()')+action('book','专项题库','Practice bank','drillHome()')+action('work','项目档案','My projects','go(6)')+action('spark','办公室生存游戏','Corporate Chaos','openChaos()')+action('save','我的笔记','My notes','go(3)')+'</section>'
 const hero='<section class="sfHero"><img src="mic.svg" alt=""><div>'+icon('mic')+bi(fresh?'今日练习':'再练一轮',fresh?'DAILY PRACTICE':'PRACTISE AGAIN')+'</div><h2>'+bi(title[0],title[1])+'</h2>'+bi('先开口回答，再对照参考句。','Speak first, then compare your answer.')+'<footer>'+B('速练 5 分钟','Quick · 5 min','session(5)','sfStart','play')+B('练习 20 分钟','Daily · 20 min','session(20)','sfLong')+'</footer></section>'
 const headingRow='<div class="sfHead">'+h('专项训练','Practice tracks')+B('全部题库','All drills','drillHome()','text')+'</div>'
 const courses='<section class="sfPanel">'+headingRow+pathsToLearn.map(progressRow).join('')+'</section>'
 const history='<section class="sfPanel">'+h('口语练习历史','Speaking history')+(db.log.map(x=>item(x.chaos!=null?'Corporate Chaos · '+esc(x.title):esc(scenarios[x.s]?.[0]||'Practice'),date(x.t),'chart',1,'historyView('+x.t+')')).join('')||tiny('完成面试或会议练习后，在这里回看回答。','Completed interviews and meetings appear here.'))+'</section>'
 const vocab='<section class="sfPanel">'+h('词汇进度','Vocabulary')+progressRow(['核心词汇','Core words',wordQuestions.flat(),'sound'],8)+action('book','按单元复习','Review by unit','studioTab=2;go(5)')+'</section>'
 const resume=db.draft?B('继续未完成的口语练习','Resume speaking session','start('+db.draft.s+',-1,true)','sfReview','play'):''
 return '<div class="sf"><div class="sfTitle"><h1>'+(full?heading:me.name?bi('你好，'+me.name,'Hi, '+me.name):bi('今日学习','Today’s practice'))+'</h1>'+(full?B('回到首页','Home','go(0)','soft','home'):'')+'</div>'+resume+(!full&&!me.projects.length?welcomeCard():'')+'<div class="sfGrid">'+(full?panel:hero)+(full?'<section class="sfPanel">'+h('下一步','Up next')+'<p>'+(weak[2]?bi('待复习最多 · '+weak[0]+'（'+weak[2]+' 题）','Most to review · '+weak[1]+' ('+weak[2]+')'):bi('下一组 · '+title[0],'Next · '+title[1]))+'</p>'+B('开始 5 分钟练习','Start 5 min','session(5)','primary','play')+'</section>':panel)+courses+'<div class="sfRail">'+(full?vocab+coverage()+history:tools+ '<section class="sfPanel">'+h('情景练习','Scenarios')+action('talk','模拟英文面试','Mock interview','go(2)')+action('show','准备一场会议','Prepare a meeting','go(1)')+action('book','学习中心','Learning hub','go(5)')+'</section>')+'</div></div>'+(full?week():quote())+'</div>'
}
go(0)
drillRoute()
function coverage(){
 const count=k=>new Set(trackQuestions[k].flatMap(x=>{
   const [a,b=a]=String(x.sec).split('–').map(Number)
   return Array.from({length:b-a+1},(_,i)=>a+i)
 })).size
 const row=(i,n,z,e)=>'<p><b>'+esc(sources[i][0])+'</b><br>'+n+' · '+tiny(z,e)+'</p>'
 return '<section class="sfPanel">'+h('内容覆盖率','Content Coverage')+
 tiny('按题目索引、主题或章节统计。只要有一道练习关联就计入，不代表原书全部内容已转化。','Counts linked topics or index entries. One drill counts as a link. Full text and individual exercises are not counted.')+
 row(0,prompts.length+'/50','面试问题索引','Interview prompts indexed')+
 row(1,cards.length+'/8','故事卡片','Story cards')+
 row(3,new Set(trackQuestions[0].map(x=>x.sec)).size+'/47','语法主题组 · '+trackQuestions[0].length+' 道练习','Grammar groups · '+trackQuestions[0].length+' drills')+
 row(4,lex.flat().length+'/504','核心词条','Headwords')+
 row(5,lex.length+'/42','与第五版共用词表，未另计','Shared lesson sets, counted once')+
 row(2,count(1)+'/31','关联章节 · 24 题','Chapters linked · 24 drills')+
 row(6,count(2)+'/7','关联章节 · 24 题','Chapters linked · 24 drills')+
 row(7,count(3)+'/9','关联章节 · 20 题','Chapters linked · 20 drills')+'</section>'
}
