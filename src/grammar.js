function grammarOnly(input){
 const forms='be:is:was:been have:has:had do:does:did:done go:goes:went:gone make:makes:made take:takes:took:taken get:gets:got:gotten give:gives:gave:given see:sees:saw:seen come:comes:came:come write:writes:wrote:written speak:speaks:spoke:spoken send:sends:sent meet:meets:met know:knows:knew:known think:thinks:thought find:finds:found build:builds:built bring:brings:brought tell:tells:told say:says:said choose:chooses:chose:chosen leave:leaves:left run:runs:ran:run understand:understands:understood keep:keeps:kept buy:buys:bought eat:eats:ate:eaten drive:drives:drove:driven feel:feels:felt begin:begins:began:begun forget:forgets:forgot:forgotten break:breaks:broke:broken pay:pays:paid spend:spends:spent'.split(' ').map(s=>s.split(':'))
 for(const v of 'work want need like use check finish start help review receive change complete discuss confirm update share explain look ask plan try agree expect prefer join support manage deliver fix attend decide call wait test move provide talk prepare develop create present arrive reply report enjoy live stay happen seem depend require include mean'.split(' ')){
  forms.push([v,v.endsWith('y')?v.slice(0,-1)+'ies':v+(/(ch|sh|s|x)$/.test(v)?'es':'s'),v==='mean'?'meant':v==='plan'?'planned':v.endsWith('y')?v.slice(0,-1)+'ied':v+(v.endsWith('e')?'d':'ed')])
 }
 const base={},third={},past={},part={}
 for(let [v,s,p,q=p] of forms){third[v]=s;base[s]=v;base[p]=v;past[v]=p;part[p]=q}
 Object.assign(base,{are:'be',were:'be',am:'be'})
 Object.assign(base,{done:'do',gone:'go',seen:'see',given:'give',taken:'take',spoken:'speak',written:'write'})
 const change=(x,map)=>Object.hasOwn(map,x.toLowerCase())?map[x.toLowerCase()]:x
 function fix(t){
  return t.replace(/\b(does|did|can|will|could|would|must|should) (he|she|it) ([a-z]+)\b/gi,(_,aux,s,v)=>aux+' '+s+' '+change(v,base))
  .replace(/\b(he|she|it) ([a-z]+)(?= (?:yesterday|last (?:week|month|year|night))\b)/gi,(_,s,v)=>s+' '+change(v,past))
  .replace(/\b(he|she|it) (?:are|is) (agree|understand|know|need)(?= (?:with|that|the|to)\b)/gi,(_,s,v)=>s+' '+change(v,third))
  .replace(/\b(I|they|we|you) (?:am|are) (agree|understand|know|need)(?= (?:with|that|the|to)\b)/gi,'$1 $2')
  .replace(/\b(I|they|we|you|he|she|it) (want|need|plan|decide|hope|try|would like)(s?) (go|meet|finish|see|ask|talk|learn|take|know|discuss|check|send|work|understand|join|say)(?= (?:the|to|with|on|about|how|what|if|this|my|a|you|us|up)\b)/gi,'$1 $2$3 to $4')
  .replace(/\b(does|do) (I|we|they|you|he|she|it)\b/gi,(m,a,s)=>{let v=/^(he|she|it)$/i.test(s)?'does':'do';return (a[0]==='D'?'D':'d')+v.slice(1)+' '+s})
  .replace(/\b(he|she|it|this|that) (don['’]t|do not)\b/gi,(_,s,v)=>s+(/['’]/.test(v)?" doesn"+v.slice(-2):" does not"))
  .replace(/\b(I|we|you|they) (doesn['’]t|does not)\b/gi,(_,s,v)=>s+(/['’]/.test(v)?" don"+v.slice(-2):" do not"))
  .replace(/\b(I|we|you|they|he|she|it) (am|is|are|was|were)\b/gi,(_,s,v)=>s+' '+(/^(was|were)$/i.test(v)?(/^(we|you|they)$/i.test(s)?'were':'was'):/^i$/i.test(s)?'am':/^(we|you|they)$/i.test(s)?'are':'is'))
  .replace(/\b(he|she|it) ([a-z]+)\b/gi,(m,s,v,i,str)=>/\b(does|did|can|will|could|would|should|must|might|may|shouldn['’]t|doesn['’]t|didn['’]t|can't|won't) $/i.test(str.slice(0,i))?m:s+' '+change(v,third))
  .replace(/\b(I|we|you|they) ([a-z]+)\b/gi,(_,s,v)=>s+' '+(Object.hasOwn(third,base[v.toLowerCase()])&&third[base[v.toLowerCase()]]===v.toLowerCase()&&v.toLowerCase()!=='is'?base[v.toLowerCase()]:v))
  .replace(/\b((?:did|does|do|can|will|could|would|should|must|may|might) (?:I|you|we|they|he|she|it)|didn['’]t|doesn['’]t|don['’]t|can['’]t|won['’]t|couldn['’]t|wouldn['’]t|shouldn['’]t|did not|does not|do not|(?:I|you|we|they|he|she|it) (?:can|will|could|would|should|must|may|might)(?: not)?) ([a-z]+)\b/gi,(_,s,v)=>s+' '+change(v,base))
  .replace(/\b((?:have|has|had|I've|you've|we've|they've)(?: already| just| never| not)?) (went|saw|wrote|spoke|gave|took|did|ate|chose|drove|knew|broke|began|forgot|came|ran)\b/gi,(_,s,v)=>s+' '+change(v,part))
  .replace(/\b((?:I|we|they|you) )([a-z]+)(?= (?:yesterday|last (?:week|month|year|night))\b)/gi,(_,s,v)=>s+change(v,past))
  .replace(/\b(how about|look(?:s|ing|ed)? forward to|interested in|thank you for|thanks for|good at) (meet|see|hear|work|join|help|go|talk|discuss|catch|speak|do|have|share|take|make|use|come|get|give|send|wait|learn|play)\b(?! (?:experience|hours|flows|data|time|a role|part|access|requests)\b)/gi,(m,s,v)=>/^work$/i.test(v)?m:s+' '+v.replace(/e$/i,'')+(/^get$/i.test(v)?'t':'')+'ing')
  .replace(/\b(discuss(?:es|ed|ing)?) about (?=the |this |that |our |your |how |what )/gi,'$1 ')
  .replace(/\b(explain(?:s|ed|ing)?) (me|him|her|us|them) (?=the |this |how |why |what )/gi,'$1 to $2 ')
  .replace(/\b(depend(?:s|ed|ing)?) of\b/gi,'$1 on')
  .replace(/\b(responsible) of (?=the |this |managing|running|creating|making)/gi,'$1 for ')
  .replace(/\b(married) with (?=him|her|me|them)\b/gi,'$1 to ')
  .replace(/\b(a|an) (apple|example|issue|error|update|hour|idea|email|opportunity|interview|meeting|project|report|user|university|one-time|team|dashboard|task|question|job|problem)\b/gi,(_,a,n)=>(/^(?:[aeio]|hour|update)/i.test(n)&&!/^one-/i.test(n)?a[0]+'n':a[0])+' '+n)
  .replace(/\b(looking forward to|look forward to) (?:hear|hearing) from you\b/gi,'$1 hearing from you')
  .replace(/\b(I|we|they|you|he|she|it) (didn['’]t|don['’]t|doesn['’]t|can['’]t|won['’]t|couldn['’]t|wouldn['’]t|shouldn['’]t) ([a-z]+)\b/gi,(_,s,a,v)=>s+' '+a+' '+change(v,base))
  .replace(/\b(there) is (many|several|two|three|four|five) (issues|people|items|questions|reports|meetings|projects|tasks)\b/gi,'$1 are $2 $3')
  .replace(/\b(information|advice|feedback|equipment)s\b/gi,'$1')
  .replace(/\b(two|three|four|five|six|seven|eight|nine|ten|[2-9]|\d{2,}) (day|week|month|year|hour|minute|project|meeting|question|task|report|issue)\b(?![- ](?:long|old|plan|period|project|deadline|notice|review|course|contract|trial)\b)(?!-)/gi,'$1 $2s')
 }
 return input.split(/(\x60[^\x60]*\x60|https?:\/\/\S+|\S+@\S+)/gi).map((s,i)=>i%2?s:fix(s)).join('')
}
function grammarBox(){
 if(active||D.open)return
 window.speechSynthesis?.cancel()
 modal([bi('只改语法','Grammar only'),
 '<div id="gc" data-original><label for="gcInput">'+bi('保留你的用词和语气。','Keep your wording and tone.')+'</label><textarea id="gcInput" lang="en" rows="4" placeholder="How about meet up tomorrow?" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div class="gcActions"><button id="gcMic" class="soft">'+icon('talk')+bi('说英语','Speak')+'</button><button id="gcCheck" class="primary">'+bi('检查语法','Check grammar')+'</button></div><small>'+bi('本地检查常见错误，可能漏检。语音识别可能使用浏览器在线服务。','Local rules may miss errors. Dictation may use your browser’s online service.')+'</small><div id="gcStatus" role="status"></div><section hidden><div id="gcLabel"></div><div id="gcResult" lang="en"></div><button class="soft" id="gcCopy">'+bi('复制结果','Copy result')+'</button></section></div>'])
 const q=id=>D.querySelector('#gc'+id),input=q('Input'),mic=q('Mic'),out=q('Result'),section=out.parentElement,check=q('Check')
 const status=(z,e)=>q('Status').innerHTML=z?bi(z,e):''
 let rec=null
 const reset=()=>{section.hidden=true;status('','')}
 input.oninput=reset
 function stop(){
  const old=rec;rec=null
  if(old){old.onresult=old.onerror=old.onend=null;try{old.abort()}catch{}}
  mic.innerHTML=icon('talk')+bi('说英语','Speak');check.disabled=false
 }
 D.addEventListener('close',()=>{stop();input.value='';out.textContent=''},{once:true})
 const fallback=()=>{stop();status('可用键盘上的听写麦克风，或直接打字。','Use keyboard dictation or type here.');input.focus()}
 mic.onclick=()=>{
  if(rec){try{rec.stop()}catch{stop()}return}
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Speech)return fallback()
  reset()
  try{
   rec=new Speech();rec.lang='en-US';rec.interimResults=false;rec.continuous=false
   rec.onresult=e=>{
    const words=e.results[0][0].transcript.trim()
    input.value+=(input.value&&!/\s$/.test(input.value)?' ':'')+words
    reset();stop();input.focus()
   }
   rec.onend=()=>{stop();status('已停止录音。','Stopped listening.')}
   rec.onerror=fallback
   rec.start();check.disabled=true;mic.innerHTML=bi('停止说话','Stop listening')
  }catch{fallback()}
 }
 check.onclick=()=>{
  if(!input.value.trim()){status('请先说或输入一句英语。','Speak or type a sentence first.');input.focus();return}
  const result=grammarOnly(input.value)
  status('','');out.textContent=result;section.hidden=false
  q('Label').innerHTML=result===input.value?bi('未发现常见错误，保留原句','No common errors found · unchanged'):bi('修改后','Corrected')
  section.scrollIntoView({block:'nearest'})
 }
 input.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter')check.click()}
 q('Copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(out.textContent);status('已复制','Copied')}
  catch{const range=document.createRange();range.selectNodeContents(out);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);status('已选中，请手动复制。','Selected. Copy the text manually.')}
 }
 input.focus()
}
