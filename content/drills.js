const drillLabels=[['语法','Grammar'],['介词','Prepositions'],['职场表达','Workplace English']]
const drillSet=`The filters ___ you narrow down the results.|help|helps|filters 是复数，动词用原形。|Plural filters takes the base form.
Let me walk you ___ this demo.|through|across|walk someone through 表示逐步演示。|Walk someone through means explain step by step.
The filters are ___ the top of the page.|at|on|at the top of 指页面顶部。|Use at the top of for a position on a page.
___ the chart below for monthly trends.|Look at|Look on|请对方看某处用 look at。|Direct attention with look at.
___ the live tracker if you need today’s figures.|Use|Make use with|直接用 use，说明何时用哪个视图。|Use gives a clear instruction.
Both reports ___ on the same source.|rely|relies|both reports 是复数。|Both reports is plural.
The total rose ___ 80 to 90.|from|by|from A to B 表示起点和终点。|From marks the starting value.
The total rose ___ 10, from 80 to 90.|by|at|by 表示变化量，to 表示终值。|By gives the change, to gives the final value.
These figures ___ closed cases only.|cover|are cover|cover 本身是动词，说明统计范围。|Cover is an active verb describing scope.
The difference ___ how we count reopened cases.|comes from|comes out|comes from 引出原因。|Comes from introduces the cause.
Who ___ the final decision on scope?|makes|make|询问单个决策人时用 makes。|Who takes a singular verb here.
I’m responsible ___ testing the change.|for|of|responsible for 后可接动名词。|Use responsible for with a noun or -ing form.
I’ll check ___ the project lead before I commit.|with|from|check with someone 表示向某人确认。|Check with someone before committing.
Could we ___ who can approve this change?|clarify|clarify about|clarify 直接接要澄清的内容。|Clarify takes the question directly.
I can ___ the testing if you handle approval.|take care of|take care for|take care of 表示负责处理。|Take care of means handle.
Adding both features ___ another week.|takes|take|动名词短语作单数主语。|An -ing phrase acts as a singular subject.
We need to agree ___ a priority.|on|to with|agree on 表示共同确定。|Agree on a shared choice.
Can we finish this ___ Friday at the latest?|by|until|by 表示最迟完成时间，until 表示持续到。|By sets a deadline. Until describes duration.
Which task should we ___ first?|tackle|tackle with|tackle 后直接接任务。|Tackle takes a direct object.
We can keep the date if we ___ the export.|put off|put out|put off 指推迟，告诉对方取舍。|Put off means postpone.
Each email ___ a check.|triggers|trigger|each 后接单数。|Each email is singular.
The flow checks ___ duplicates.|for|to|check for 表示检查有没有。|Check for means look for a possible issue.
We turned the email ___ a task.|into|in|turn A into B 表示转化。|Turn A into B describes a transformation.
This step ___ the need to copy data manually.|eliminates|eliminates away|eliminate 已有去除之意。|Eliminate already means remove.
The flow runs ___ a request arrives.|whenever|during|whenever 后接完整从句。|Whenever introduces a clause. During takes a noun.
The sync ___ before the alert arrived.|had failed|has failed|过去事件之前已发生，用过去完成时。|Past perfect marks an earlier past event.
The job runs ___ 9 a.m. every day.|at|on|具体时刻用 at。|Use at for a clock time.
The sync failed ___ Monday morning.|on|in|具体某一天的早晨用 on。|Use on with a specific morning.
First, ___ the last successful run.|check|check out of|直接用 check 指明排查动作。|Check names the action clearly.
We’ll ___ the failed records only.|retry|retry again on|retry 已包含再试的意思。|Retry already means try again.
Every suggestion must ___ before use.|be reviewed|reviewing|must be 加过去分词构成被动。|Use must be plus a past participle.
The decision stays ___ the reviewer.|with|for|stay with 表示权责仍归某人。|Stays with identifies who retains control.
We rely ___ human review for exceptions.|on|in|rely on 表示依靠。|Rely pairs with on.
The tool ___ a name for each field.|suggests|suggests to|suggest 直接接建议内容。|Suggest takes the proposed item directly.
The reviewer has ___ on each suggestion.|the final say|the last decide|have the final say 表示有最终决定权。|The final say means decision authority.
What ___ when you tried it yesterday?|happened|has happened|yesterday 指已结束的过去。|Yesterday requires the simple past.
Let’s start ___ one team.|with|by|start with 后接起点，start by 后常接动作。|Start with a starting point, start by doing something.
We ran the pilot ___ two weeks.|for|since|for 接时长，since 接起点。|For gives duration. Since gives a starting point.
Could you ___ the last time this happened?|describe|describe about|describe 直接接具体事件。|Describe takes a direct object.
Let’s ___ the pilot to one team.|limit|limit down|limit A to B 明确试点范围。|Limit A to B defines scope.
We ___ the issue yesterday.|found|have found|确定的过去时间用一般过去时。|Use simple past with yesterday.
We’re waiting ___ approval.|for|on to|wait for 后接等待的事项。|Wait for introduces what you need.
I’ll update you ___ the delay this afternoon.|on|to|update someone on something 表示告知进展。|Update someone on a topic.
I’d like to ___ a delivery risk.|flag|flag out|flag 直接提醒对方注意风险。|Flag a risk to draw attention to it.
The issue ___ two teams.|affects|affects on|affect 直接接受影响的对象。|Affect takes a direct object.
I ___ in operations before I moved into automation.|worked|have worked|上一段经历已经结束。|Use simple past for a completed career stage.
I moved ___ operations into automation.|from|off|from 和 into 交代转岗路径。|From marks the previous role.
My current role focuses ___ automation.|on|at|focus on 表示聚焦。|Focus pairs with on.
I ___ a process that took too long.|identified|identified out|identify 直接接发现的问题。|Identify takes the issue directly.
That experience helped me ___ the business need.|understand|understanding|help someone do something 表示帮助某人做事。|Use help someone do something.`.split('\n').map(s=>s.split('|'))
const exercises=lessons.flatMap((l,i)=>[l.slice(7,12),...drillSet.slice(i*5,i*5+5)].map((a,j)=>({i,j,k:j>>1,a,id:i*6+j})))
me.drills??={};me.scripts??={};me.dictation??={}
const targets=[
['从哪里看起？中间显示什么？最后看什么趋势？','Where should I start? What do the cards show? Which trend matters?','Start with ___. The cards show ___. The chart shows ___.'],
['两张报表分别在算什么？差异来自哪里？','What does each report count? Why do the totals differ?','One report counts ___. The other counts ___. The difference comes from ___.'],
['你负责什么？哪项决定需要谁批准？','What do you own? Who approves the change?','I’m responsible for ___. I’ll check with ___ before I commit.'],
['加需求影响什么？建议先做哪项？','What changes if you add scope? What comes first?','If we add ___, we’ll need ___. I suggest we tackle ___ first.'],
['触发条件是什么？怎么避免重复？','What triggers the flow? How do you prevent duplicates?','When ___ arrives, the flow checks for ___. Then it creates ___.'],
['哪次运行失败了？下一步查什么？','Which run failed? What will you check next?','The sync failed on ___. I would check ___ before retrying ___.'],
['AI 建议什么？谁决定？','What does AI suggest? Who decides?','The tool suggests ___. The reviewer can ___ or ___.'],
['上次发生了什么？怎么小范围验证？','What happened last time? How will you test the idea?','Could you describe ___? Let’s start with ___ and measure ___.'],
['问题影响谁？下次何时更新？','Who is affected? When will you update them?','We found ___. This affects ___. I’ll update you by ___.'],
['以前做什么？什么问题让你转岗？','What did you do before? What made you change roles?','I worked in ___. I noticed ___. That led me to explore ___.']]
const drillDone=x=>me.drills[x.id]===1, misses=()=>exercises.filter(x=>me.drills[x.id]===-1)
function drillHome(){
showStudio(5,B('学习中心','Learning hub','studioTab=0;learn()','text')+'<h1>'+bi('专项题库','Practice bank')+'</h1>'+bi('先说，再看参考。每道题都可以打开提示或切换打字。','Speak first, then compare. Open a hint or switch to typing at any time.')+labMenu()+'<div class=tiles>'+drillLabels.map(([z,e],k)=>{let sets=exercises.filter(x=>x.k===k);return '<button class=tile onclick="runDrills('+k+')"><i class=t'+k+'>'+icon(['book','pen','talk'][k])+'</i><b>'+bi(z,e)+'</b><small>'+sets.filter(drillDone).length+' / 20 · '+bi(['时态、语序、主谓一致','时间、位置、固定搭配','表达取舍、澄清、汇报'][k],['Tense, word order, agreement','Time, location, collocations','Trade-offs, clarification, updates'][k])+'</small></button>'}).join('')+'</div><section class=card>'+h('对照原书复习','Reading guide')+bi('语法补充练习 · 1–17 现在与过去，23–42 完成时，138–142 动名词，173–182 介词，183–200 短语动词。','Grammar exercises · 1–17 present and past, 23–42 perfect forms, 138–142 -ing forms, 173–182 prepositions, 183–200 phrasal verbs.')+'<p>'+ref(3)+'</p>'+bi('职场表达 · 参考 Plain English at Work 的简明表达原则。站内题目按工作情境另编。','Workplace English · Plain English at Work is the reading companion. The drills use original workplace examples.')+'<p>'+ref(2)+'</p></section>'+h('按单元练','By lesson')+lessons.map((l,i)=>B((i+1)+' · '+l[0]+'　'+exercises.filter(x=>x.i===i&&drillDone(x)).length+'/6',(i+1)+' · '+l[1]+'　'+exercises.filter(x=>x.i===i&&drillDone(x)).length+'/6','unit('+i+')','item')).join(''))}
const normalDrill=v=>v.trim().toLowerCase().replace(/\s+/g,' ').replace(/’/g,"'").replace(/[.!?]$/,'')
function writing(i){let t=targets[i],key=i+'-'+me.selected;return '<div class=hint>'+bi(t[0],t[1])+'<p>'+t[2]+'</p></div>'+input('own','替换空白，写两三句自己的话（自动保存）','Replace the blanks with your own details (autosaved)',me.scripts[key]||'',true).replace('<textarea','<textarea oninput="me.scripts[&quot;'+key+'&quot;]=this.value;persist()"')}
function coachNote(i){
const notes=[
['只说听众要做的决定。把「这里有三张图」改成一个操作建议。','Give the audience a decision. Replace a chart count with an instruction.','If you need to follow up today, start with the live tracker.'],
['比较之前先说清单位和时间。两个数字都对，也可能回答了不同的问题。','Define the unit and period first. Two valid figures can answer different questions.','Are we counting cases opened this month or cases closed this month?'],
['把执行责任与审批权拆开，避免泛泛地抱怨协作。','Separate delivery from approval. Ask for the decision you need.','I can own the build. Who signs off on changes to the scope?'],
['让业务方选择。明确一个可保留的承诺和一个需要延后的功能。','Offer a choice. Name the commitment you can keep and the feature that must wait.','We can keep Friday’s deadline if we move the export to next week.'],
['向业务方讲少了哪一步手工操作，向技术方讲触发条件。','Tell business users which step disappears. Tell engineers what triggers the flow.','You no longer need to copy the email into the tracker.'],
['展示异常时，先描述能核实的事实，再说怎样排查。','Separate observations from hypotheses during incident review.','One record is missing. I’ll compare the source and destination before retrying.'],
['说明人在哪里接手，再请客户给一个应该拒绝的例子。','Explain the handoff and ask for an example a reviewer should reject.','What would make you reject a suggested field name?'],
['先看客户上一次实际操作，找出最慢的一步，约定试点成功标准。','Observe the last real task, locate the delay and agree on a pilot measure.','Could you show me the last request you handled? Which step took the longest?'],
['先说坏消息，把已知影响和未知因素分开，承诺下次同步时间。','State the setback, separate known impact from uncertainty and commit to an update.','We missed the deadline. We’re still checking the impact. I’ll update you by noon.'],
['用一件具体工作解释转岗动机，再接一个能验证的例子。','Explain the move with a concrete task, then give evidence.','In operations, I kept seeing the same manual checks. That led me to explore automation.']]
let [z,e,s]=notes[i],r=[2,2,7,2,6,6,6,6,7,1][i]
return '<details class=thin><summary>'+bi('拆解表达 · ','Speaking tip · ')+esc(sources[r][0])+'</summary><p>'+bi(z,e)+'</p><div class=hint>'+esc(s)+'</div>'+tiny('原创情境示例 · 延伸阅读','Original example · Further reading')+' '+ref(r)+'</details>'}
function drillRoute(){if(active)return;switch(location.hash){case '#grammar':trackPage(0);break;case '#natural':trackPage(1);break;case '#tech':trackPage(2);break;case '#eq':trackPage(3);break;case '#stories':trackPage(4);break;case '#drills':drillHome();break;case '#prep':runDrills(1);break;case '#first':unit(0);break;case '#words':studioTab=2;learn();break;case '#books':studioTab=3;learn();break}}
window.addEventListener('hashchange',drillRoute)
