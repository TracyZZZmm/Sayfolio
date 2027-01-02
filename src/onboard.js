function welcomeCard(){
 return '<button class="sfWelcome" onclick="profile()">'+icon('work')+'<span><b>'+bi('用你的项目练英语','Practise with your own project')+'</b>'+tiny('导入 LinkedIn 经历或手动添加','Import LinkedIn experience or add a project')+'</span>'+icon('next')+'</button>'
}
function addLink(){return B('添加你的第一个项目','Add your first project','profile()','soft','plus')}
function privacyLine(){return '<p>'+tiny('仅保存在当前浏览器。请省略客户姓名、内部编号和机密数据。','Saved in this browser only. Leave out client names, internal IDs and confidential details.')+'</p>'}
function importButton(){return B('导入经历或职位描述','Import experience or job description','readExperience()','soft','work')}
function firstProject(){
 return '<div class=row><h1>'+bi('我的档案','My profile')+'</h1>'+B('编辑资料','Edit profile','editBio()')+'</div>'+(me.name?'<b>'+esc(me.name)+' · '+esc(me.title)+'</b>':'')+'<section class="card sfFirst"><div class=tag>'+bi('0 个项目','0 projects')+'</div>'+h('从一件你做过的小事开始','Start with one thing you did')+'<p>'+bi('改过一张报表？解决过一次交接问题？写下你做的那一步，就可以开始练习汇报和面试。','Improved a report or fixed a handover? Start with your contribution and practise telling the story in a demo or interview.')+'</p>'+B('手动添加项目','Add a project','editP(true)','primary','plus')+'</section><section class="card sfFirst">'+h('从 LinkedIn 或工作描述开始','Start from LinkedIn or a job description')+'<p>'+bi('导入你的职位文件、上传项目笔记，或粘贴一段职责。选出你实际做过的内容，再补充细节。','Import your positions, upload project notes or paste your responsibilities. Choose something you actually did and fill in the details.')+'</p>'+importButton()+privacyLine()+'</section>'
}
function sfPositions(text){
 const rows=[];let row=[],cell='',quote=false
 text=text.replace(/^\uFEFF/,'')+'\n'
 for(let i=0;i<text.length;i++){
  const c=text[i]
  if(c==='"'){if(quote&&text[i+1]==='"'){cell+='"';i++}else quote=!quote}
  else if(!quote&&(c===','||c==='\n')){row.push(cell.trim());cell='';if(c==='\n'){rows.push(row);row=[]}}
  else cell+=c
 }
 if(quote)throw Error()
 const head=rows.shift().map(x=>x.toLowerCase().replace(/[\s_]/g,''))
 const field=(r,...keys)=>r[head.findIndex(x=>keys.includes(x))]||''
 return rows.map(r=>({role:field(r,'title','jobtitle','position','职位','职位名称'),company:field(r,'companyname','company','公司名称','公司'),body:field(r,'description','summary','描述','职位描述','说明')})).filter(r=>r.role||r.body)
}
function sfIdeas(text){
 const topics=[
 [/dashboard|report|visuali[sz]|tableau|power bi|报表|仪表盘|看板/i,'报表与决策','Reporting','谁使用这份报表做了什么决定？','What decision did your report help someone make?',0],
 [/automat|workflow|manual|process|自动化|流程/i,'流程改进','Process improvement','你改进了哪个手动步骤？','Which manual step did you improve?',4],
 [/\bai\b|machine learning|llm|人工智能|模型/i,'AI 应用','AI application','你怎样验证模型输出？','How did you verify the model output?',6],
 [/customer|client|sales|客户|销售/i,'客户需求','Customer discovery','哪次客户反馈改变了做法？','What customer feedback led to a change?',7],
 [/data|sql|分析|数据/i,'数据质量','Data quality','你发现并核实了什么问题？','What issue did you identify and verify?',1],
 [/team|stakeholder|collaborat|communicat|跨部门|协作|团队/i,'团队协作','Team collaboration','你如何协调不同的意见？','How did you resolve a disagreement?',2],
 [/deploy|sync|api\b|system|软件|系统|部署/i,'系统交付','System delivery','你如何排查上线问题？','How did you investigate a rollout issue?',5]]
 const matches=topics.filter(x=>x[0].test(text))
 return matches.length?matches:[[null,'一次工作改进','A change at work','哪件事情因为你做得更好了？','What did you make better?',9]]
}
function readExperience(){
 modal([bi('导入工作经历','Import experience'),'<div id="sfImport" data-original>'+tiny('在 LinkedIn 下载个人数据后解压，选择 Positions.csv。也可直接粘贴 Experience 或职位描述。','Unzip your LinkedIn data export and select Positions.csv, or paste your Experience section or job description.')+'<p><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/mypreferences/d/download-my-data">'+bi('前往 LinkedIn 下载数据 ↗','Get my LinkedIn data ↗')+'</a></p><label>'+bi('导入职位 CSV 或项目笔记 TXT','Import positions CSV or project notes TXT')+'<input type="file" accept=".csv,.txt" id="sfFile"></label><label hidden id="sfPick">'+bi('选择一段经历','Choose a role')+'<select id="sfRoles"></select></label><label>'+bi('工作描述或项目笔记','Role description or project notes')+'<textarea id="sfText" rows="5" placeholder="I built reports for the operations team…"></textarea></label>'+privacyLine()+'<button class="primary" id="sfSuggest">'+bi('看看哪些经历可以讲','Find project ideas')+'</button><div aria-live="polite" id="sfIdeas"></div></div>'])
 const q=id=>D.querySelector('#sf'+id),file=q('File'),text=q('Text'),roles=q('Roles'),pick=q('Pick'),ideas=q('Ideas')
 let positions=[],imported=false,revision=0
 function resetImport(){
  positions=[];pick.hidden=true;roles.replaceChildren();ideas.replaceChildren()
  if(imported)text.value=''
  imported=false
 }
 function fill(){const pos=positions[roles.selectedIndex];text.value=[pos.role,pos.body].filter(Boolean).join('\n');ideas.replaceChildren();imported=true}
 roles.onchange=fill
 text.oninput=()=>{revision++;ideas.replaceChildren()}
 D.addEventListener('close',()=>{
  revision++;resetImport();file.value='';text.value=''
 },{once:true})
 file.onchange=async()=>{
  const f=file.files[0],request=++revision
  resetImport()
  if(!f)return
  const current=()=>request===revision&&D.open&&file.isConnected&&file.files[0]===f
  try{
   if(f.size>1000000||!/\.(txt|csv)$/i.test(f.name))throw Error()
   const raw=await f.text()
   if(!current())return
   if(/\.txt$/i.test(f.name)){text.value=raw;imported=true;return}
   positions=sfPositions(raw);if(!positions.length)throw Error()
   positions.forEach((p,i)=>roles.add(new Option([p.role,p.company].filter(Boolean).join(' · ')||String(i+1),i)))
   pick.hidden=false;fill()
  }catch{
   if(!current())return
   resetImport()
   ideas.innerHTML=bi('无法读取，请选择不超过 1 MB 的职位 CSV 或 TXT，也可以粘贴文字。','Choose a positions CSV or TXT up to 1 MB, or paste the text.')
  }
 }
 q('Suggest').onclick=()=>{
  const raw=text.value.trim(),role=pick.hidden?'':(positions[roles.selectedIndex]?.role||'')
  if(!raw){ideas.innerHTML=bi('先输入一段工作经历。','Enter a description first.');return}
  ideas.innerHTML='<p>'+bi('这些只是关键词提示。只选择你做过的项目。','These are keyword suggestions. Choose only work you did.')+'</p>'
  for(const [,z,e,zh,en,unit] of sfIdeas(raw)){
   const b=document.createElement('button');b.className='sfIdea'
   b.innerHTML='<b>'+bi(z,e)+'</b>'+tiny(zh,en)
   b.onclick=()=>{D.close();editP(true,{name:lang==='zh'?z:e,tag:role?role+" · "+e:e,unit,context:'',action:'',result:''})
    const a=D.querySelector('[name=context]');D.querySelector('[name=name]').select()
    a.closest('label').insertAdjacentHTML('beforebegin','<div class="hint sfSource">'+bi(zh,en)+'<p>'+esc(raw.slice(0,600))+'</p>'+B('将原文填入背景','Use text as context','event.preventDefault()','soft')+'</div>')
    D.querySelector('.sfSource button').onclick=ev=>{ev.preventDefault();a.value=raw;a.focus()}
   }
   ideas.append(b)
  }
  ideas.scrollIntoView({block:'nearest'})
 }
}
