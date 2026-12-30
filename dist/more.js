// Append only. Existing progress keys c0-0 … c0-47 must stay stable.
// Extra workplace examples per topic, grouped by the textbook's exercise ranges.
const variants = [
["常态看主语，临时任务用进行时","Check agreement for routines and use the continuous for temporary work",
"The job [runs] every night. (run)","We [are moving] the files right now. (move)","She normally [leads] the call. (lead)","Our clients [prefer] email. (prefer)","This week I [am covering] for Jo. (cover)","The system [sends] a reminder every Monday. (send)","I [am sharing] my screen right now. (share)","This chart [shows] monthly totals. (show)","We usually [meet] online. (meet)"],
["区分过去的过程与突然发生的事件","Distinguish a past activity from an event that interrupted it",
"We [were testing] the flow when it crashed. (test)","I [sent] the file yesterday. (send)","The call [began] at nine yesterday. (begin)","She [was speaking] when the line went dead. (speak)","I [found] a bug during yesterday’s demo. (find)","They [were waiting] for approval when I called. (wait)"],
["留意表示过去和现在的时间词","Check the time reference",
"Last year I [managed] two accounts. (manage)","Now the report [refreshes] daily. (refresh)","The team [grew] last year. (grow)","We [are investigating] the issue right now. (investigate)"],
["强调成果用完成时，持续动作可用完成进行时","Use the perfect for results and the perfect continuous for ongoing work",
"She [has closed] six cases so far. (close)","I [have been testing] all morning and I’m still at it. (test, continuous)","We [have received] three bids so far. (receive)","He [has been waiting] since noon. (wait, continuous)","I [have written] two reports so far. (write)"],
["明确的过去时间用一般过去时","Use the simple past with a finished time","We [met] last Friday. (meet)"],
["留意 since 和日常频率","Look for since or routine frequency","She [has known] the client since May. (know)","I [review] alerts every day. (review)","He [has been] on the team since June. (be)"],
["明确的过去时间","A finished time","I [joined] the team in 2024. (join)"],
["区分已结束时间和截至目前","Contrast finished time with results so far","We [lost] two accounts last year. (lose)","I [have seen] three errors so far. (see)","The issue [came] up yesterday. (come)","She [has made] five calls so far. (make)","We [chose] a vendor last month. (choose)"],
["过去的过去用 had 加过去分词","Use had with a participle for an earlier past event","By noon we [had finished] the audit. (finish, past perfect)","I [was presenting] when the call dropped. (present)","They [left] at five yesterday. (leave)"],
["过去的习惯和过去发生的事","Past habits and completed events","We [used to] log everything on paper. (past habit, use)","The team [held] a review yesterday. (hold)","I [was typing] when you called. (type)","I [used to] work nights. (past habit, use)"],
["看时间标记","Look for the time marker","I [have handled] six tickets so far. (handle)"],
["时间表、安排、当场决定","Schedules, arrangements and spontaneous decisions","The session [starts] at nine tomorrow. (start, timetable)","I [will check] that for you now. (check, will)","We [are meeting] the client tomorrow. (meet, arranged)","I’ll call when the demo [ends]. (end)"],
["看计划或决定的提示","Look for a plan or decision","I [am going to] propose a pilot. (going to)","We [are visiting] the site tomorrow. (visit, arranged)","I [will send] it now. (send, will)","They [are going to] hire a designer. (going to)"],
[],
["将来能够","Future ability","We’ll be [able to] share it tomorrow. (ability)"],
["表示可能","Possibility","The rollout [might] slip. (possibility, m…)"],
["区分能力、可能与推断","Ability, possibility or deduction","[Could] you repeat that? (polite, C…)","It [must] be the old version. (strong deduction)","That [can’t] be right. (negative deduction, can)"],
["区分禁止、建议与非必要","Prohibition, advice or lack of obligation","You [must not] share passwords. (must, two words)","You [need not] attend both calls. (need, two words)","We [should] document the risk. (advice, s…)","You [do not have to] print it. (have to, four words)","We [should not] promise a date yet. (should, two words)"],
["情态动词的固定结构","Modal patterns","We had [better] act now. (had b…)","You ought [to] confirm the scope.","She [has to] report it today. (have to)"],
["should 后接原形，过去的建议用完成式","Use a base verb or a perfect form after should","We should [check] the totals. (check)","I should [have asked] sooner. (ask, past regret)"],
["情态动词后用原形","Base form after a modal","Can you [join] us? (join)"],
["真实条件用现在时，假设用过去时","Present for real conditions, past for hypothetical ones","If she [agrees], we’ll start. (agree)","If we [had] time, we would retest. (have)","If it [fails], I’ll call you. (fail)","If I [knew], I would tell you. (know)","If he [asks], I’ll send the file. (ask)"],
["过去未实现的条件用过去完成时","Past perfect for an unreal past condition","If we [had known], we would have paused. (know)","If I [had seen] it, I would have flagged it. (see)","If we [had] more staff now, we could help. (have)"],
["看主句中的 would","Check the main clause","I would wait if I [were] you. (be, formal)"],
["对现在用过去式，对过去用过去完成时","Past for present wishes, past perfect for regrets","I wish I [knew] the answer. (know)","I wish we [had tested] it before launch. (test)"],
["被动语态用 be 加过去分词","Use be plus the past participle","The file was [sent] yesterday. (send)","Requests are [reviewed] daily. (review)","The quote has been [approved]. (approve)","Two errors were [found]. (find)","The form must be [signed]. (sign)","The data is being [checked]. (check)","The fee will be [paid] tomorrow. (pay)","Access was [granted] last night. (grant)","The logs had been [deleted]. (delete)","The patch can be [tested] now. (test)"],
["请他人做某事用过去分词","Use a participle for arranged services","We had the report [translated]. (translate)"],
["注意助动词与语序","Check auxiliaries and word order","When [did] the issue start yesterday?","How often [does] the system refresh?","[Are] you sharing your screen now?","Where [is] the latest report stored? (present)"],
["间接问句用陈述语序，按提示回移时态","Use statement order in indirect questions and backshift when requested","Do you know where [the file is]? (is / the file)","She said she [was] busy. (am, backshift)","He asked when [we could start]. (could / we / start)","She told [me] to wait. (I)","He said he [would] call. (will, backshift)","I asked if she [had seen] it. (saw, backshift)","Can you tell me how [it works]? (works / it)","She asked who [owned] the task. (owns, backshift)","He asked us [to stay]. (stay)","Do you know why [it failed]? (failed / it)"],
["看前一个动词的搭配","Check the verb pattern","We agreed [to wait]. (wait)","I avoid [sharing] private data. (share)","They plan [to expand]. (expand)","She suggested [testing] again. (test)","We decided [to pause]. (pause)"],
["介词后接动名词","Use a gerund after a preposition","Thanks for [joining]. (join)","We saved time by [automating] checks. (automate)"],
[],[],[],
["不可数名词和量词","Uncountable nouns and units","One piece of [advice] helped me. (advice)","We need more [information]. (information)","We received three [requests]. (request)","The equipment [is] ready. (be, present)"],
["根据首音选冠词","Choose by initial sound","We need [an] estimate.","It took [a] week."],
["特指或最高级","Specific reference or superlative","I opened a file. [The] file was empty.","This is [the] fastest option."],
["看可数性与单复数","Check countability and number","How [many] tasks remain?","How [much] time is left?","Each request [has] an owner. (have)","Both reports [are] ready. (be)"],
["看先行词和所属关系","Check the antecedent and possession","Jo, [who] leads testing, is away.","The tool, [which] we built last year, is live.","I called the client [whose] order was late."],
["修饰动作通常用副词","Use an adverb for an action","She explained it [clearly]. (clear)"],
["看 than 和 the","Look for than and the","This route is [faster] than ours. (fast)","It’s the [best] option. (good)"],
["注意频率副词和宾语的位置","Place adverbs and objects carefully","She [usually checks] the logs. (checks / usually)","We [have already sent] it. (already / have / sent)","Please [send it back]. (back / send / it)"],
["具体时间、星期、月份","Clock time, weekday or month","The demo starts [at] noon.","We launched [in] April."],
["楼层用哪个介词？","Which preposition goes with a floor?","Our team is [on] the third floor."],
["表示方式","Method of delivery","Send it [by] email. (b…)"],
["动词和形容词的固定搭配","Fixed preposition patterns","It depends [on] the budget.","I’m responsible [for] testing."],
["根据括号里的意思补全短语","Complete the phrasal verb using the clue","Let’s set [up] a call. (arrange)","We rolled [out] the update. (released)","Please fill [in] the form. (complete, i…)","We put [off] the review. (postponed)","She took [over] the project. (assumed control)","We ran [into] a problem. (encountered)","Please bring [up] the issue. (mention)","I’ll look [into] it. (investigate)","Let’s break it [down]. (simplify)","The pilot paid [off]. (proved worthwhile)","We called [off] the demo. (cancelled)","The client backed [out]. (withdrew)","I’ll find [out] why. (discover)","We carried [out] the audit. (performed)","Please point [out] the error. (identify)","Can you sum [up] the findings? (summarise)"]
]
const coreCount=courseRows[0].length
variants.forEach(([z,e,...lines],i)=>lines.forEach(line=>{
 const [,a,m,b]=line.match(/^(.*?)\[(.+?)\](.*)$/)
 courseRows[0].push([courseRows[0][i][0],a+'___'+b,m,z,e])
 grammarNotes.push([z,e])
}))
