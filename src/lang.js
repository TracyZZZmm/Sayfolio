// Add UI strings in Chinese and English together. User content stays verbatim.
const english={
'首页':'Home','职场练习':'Workplace','面试训练':'Interviews','我的笔记':'My notes','成长记录':'Progress',
'讲清仪表板的数据差异':'Explain the dashboard numbers','项目展示':'Presentation','业务团队':'Business team',
'创建日期和关闭日期可以跨月。例如五月创建，六月关闭。':'A return can span two months. For example, it might open in May and close in June.',
'先告诉对方选哪个日期，再举一个跨月例子。':'Recommend a date first. Then give an example that spans two months.',
'和技术团队确认统计口径':'Agree on counting rules','需求澄清':'Requirements','技术团队':'Engineering',
'两个视图分别使用创建和关闭时间。':'One view uses the creation date. The other uses the closure date.',
'明确字段、时间和预期结果，避免只说系统会处理。':'Name the fields, dates and expected results so the team can test your logic.',
'临时加需求，怎么回应？':'Handle a last-minute request','会议沟通':'Team meeting','项目负责人':'Project lead',
'时间只够做一项。原计划是完成数据核对。':'You only have time for one task. You originally planned to finish the data checks.',
'先说建议和理由，再请对方确认优先级。':'Give your recommendation and reasoning, then ask the lead to confirm priorities.',
'把项目讲成面试故事':'Tell your project story','跨团队沟通':'Cross-team communication','面试官':'Interviewer',
'用你自己的项目。可以参考退货仪表板示例。':'Use your own project or try the returns dashboard example.',
'区分个人贡献与团队成果。只有掌握证据时才补充结果。':'Separate your contribution from the team’s work. Only mention results you can support.',
'解释一次优先级取舍':'Explain a trade-off','决策能力':'Decision-making',
'可以用演示前临时增加导出需求的例子。':'Try the example of a last-minute export request before a demo.',
'补充对方的实际反应和最终决定。':'Describe how the stakeholder responded and what you decided together.',
'用一分钟介绍自己的转岗':'Describe your career change in a minute','自我介绍':'Introduction',
'选择一段真实工作经历和一个反复出现的问题。':'Pick a real work experience and a recurring problem.',
'用一件具体的事说明转岗动机，再连接到新岗位。':'Use one specific event to explain your motivation, then connect it to your new role.',
'我用一个例子来说明。':'Use this to introduce a concrete example.',
'我们应该优先做哪一项？':'Ask the team to agree on what comes first.',
'我建议先从小范围开始。':'Suggest a small first step without sounding pushy.',
'本机存储不可用，记录仅在本页有效。':'Local storage is unavailable. Changes will only last until you reload.',
'当前浏览器不支持朗读':'This browser does not support speech playback.',
'职场':'Work','面试':'Interview','笔记':'Notes','本周练习':'This week','查看成长':'Progress','每日一句':'Daily phrase','朗读':'Listen','已收藏':'Saved','收藏':'Save','换一句':'Next phrase',
'今天想练习什么？':'What would you like to practise today?',
'上次的练习':'Last session','今日推荐':'Today’s pick','5 分钟':'5 min','继续练习':'Resume','开始练习':'Start practice','快速练习':'Quick practice',
'准备一场会议':'Prepare for a meeting','澄清需求、回应临时变更':'Clarify requests and handle changes',
'演练项目展示':'Rehearse a presentation','用关键词脱稿讲清项目':'Present from keywords, without a script',
'模拟英文面试':'Practise an interview','用真实经历回答面试追问':'Answer follow-ups with real stories',
'记录一句表达':'Capture a phrase','记下刚才没说好的那句话':'Save something you want to say better',
'请先结束录音':'Stop recording first.','快速记录':'Quick note','选择你下一场会议的听众和目标。':'Choose your audience and goal for the next meeting.',
'从一个项目开始，练习回答面试官的追问。':'Start with a project and practise answering follow-up questions.',
'我的项目故事':'My project stories','搜索项目或英文表达':'Search projects or phrases','练习历史':'Practice history','查看回答对比':'Compare answers',
'完成一次练习后，在这里回看第一遍和重讲的区别。':'Finish a session to compare your first and final answers here.',
'开始第一次练习':'Start your first session','全部':'All','表达':'Phrases','项目故事':'Project stories','用它练面试':'Use in interview','编辑':'Edit',
'暂无匹配的笔记。可以先记录一段项目经历。':'No matching notes yet. Try adding a project story.','记录项目':'Add a story','关闭':'Close',
'标题（选填）':'Title (optional)','当时想说什么？中英文都可以。':'What did you want to say? Write in English or Chinese.',
'仅保存在当前浏览器，请勿填写公司机密。':'Saved in this browser only. Leave out confidential details.',
'保存笔记':'Save note','删除':'Delete','删除这条笔记？':'Delete this note?','回答对比':'Compare answers','第一遍':'First take','追问':'Follow-up','重讲':'Final take',
'仅录音，未保留音频':'Voice only. Audio was not saved.','再练一次':'Practise again','稍后继续':'Resume later',
'看提纲回答':'Use the outline','应对追问':'Answer a follow-up','脱稿重讲':'Try without notes','示例题':'Sample question','听问题':'Listen','中文释义':'Chinese translation',
'业务方':'Business','技术方':'Engineering','关键词提示':'Keywords','可以录音，也可以在这里输入你的英文回答…':'Record or type your answer in English…',
'录音仅供本轮回听，离开后只保留文字。':'Audio is available during this session only. Only text is saved.',
'开始录音':'Record','听追问':'Follow-up','看练习建议':'View tips','完成练习':'Finish','上一步':'Previous step',
'切换听众将重新开始，确定吗？':'Switching audience restarts this exercise. Continue?',
'重新录音':'Record again','录音已就绪，仅在本轮可回听。':'Recording ready. Replay it before leaving this session.',
'停止录音':'Stop','无法使用麦克风，请允许录音或用文字回答。':'Microphone unavailable. Allow microphone access or type an answer.',
'请先录音或输入回答。':'Record or type an answer first.','重讲前，试试这样说':'Try this on your next take',
'参考表达 · 场景示例，未经 AI 评分':'Sample answer · No AI scoring','听示例':'Listen','隐藏示例并重讲':'Try without notes',
'已完成一次练习':'Session complete','第二遍有没有更早点明结论？把你最满意的一句留给下次面试。':'Did you get to the point sooner? Save your best line for your next interview.',
'保存为项目故事':'Save as a project story','回首页':'Home'
}
let lang='en'
try{lang=(localStorage.sfPublicLanguage)==='zh'?'zh':'en'}catch{}
function tr(t){
 if(lang==='zh')return t
 return t.split(' · ').map(part=>{
 let s=part.trim()
 if(english[s])return part.replace(s,english[s])
 return part.replace(/^已完成 (\d+) 次$/, '$1 completed').replace('每周目标 5 次','Goal: 5 per week')
 .replace(/^第 (\d) \/ 3 步　(.+)$/,(_,n,a)=>'Step '+n+' of 3 · '+english[a])
 .replace('录音中','Recording').replace(/^(\d+) 秒$/,'$1 s')
 }).join(' · ')
}
const originals=new WeakMap()
function updateText(node,key,read,write,format=tr){
 let info=originals.get(node)||{}
 const old=info[key],raw=old&&old.out===read?old.raw:read,out=format(raw)
 info[key]={raw,out};originals.set(node,info)
 if(out!==read)write(out)
}
function localise(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 const n=walker.currentNode,p=n.parentElement
 if(p.closest('script,style,textarea,[data-original],.languages'))continue
 let fmt=tr
 if(p.matches('time'))fmt=()=>now.toLocaleDateString(lang==='zh'?'zh-CN':'en-IE',{month:'long',day:'numeric',weekday:'long'})
 if(p.matches('.days span'))fmt=t=>lang==='zh'?t:['M','T','W','T','F','S','S']['一二三四五六日'.indexOf(t)]
 updateText(n,'value',n.data,v=>n.data=v,fmt)
 }
 for(let el of document.querySelectorAll('[placeholder],[aria-label]:not(.languages)'))for(let a of ['placeholder','aria-label'])if(el.hasAttribute(a))updateText(el,a,el.getAttribute(a),v=>el.setAttribute(a,v))
 for(let b of document.querySelectorAll('[data-language]'))b.setAttribute('aria-pressed',String(b.dataset.language===lang))
 document.documentElement.lang=lang==='en'?'en':'zh-CN'
 const title=lang==='en'?'Sayfolio · Workplace English':'Sayfolio · 职场英语练习室'
 if(document.title!==title)document.title=title
}
const languages='<div class="languages" role="group" aria-label="Language / 语言"><button type="button" lang="zh-CN" data-language="zh" onclick="setLanguage(this)">中文</button><button type="button" lang="en" data-language="en" onclick="setLanguage(this)">EN</button></div>'
function setLanguage(b){lang=b.dataset.language;try{localStorage.sfPublicLanguage=lang}catch{}localise();document.querySelector('#chaos')?.contentWindow?.syncLanguage?.()}
new MutationObserver(localise).observe(document.body,{subtree:true,childList:true})
Object.assign(english,{'学习中心':'Learn','我的档案':'My profile','学习':'Learn','讲讲你的工作。我应该关注什么？':'Walk me through your work. What should I pay attention to?'})

Object.assign(english,{'成长记录':'My progress','进度':'Progress'})
