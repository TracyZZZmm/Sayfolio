const meanings=[["放弃", "勇敢的", "未婚男子", "艰难", "数据", "嫉妒的", "符合资格", "热切的", "誓言", "分寸感", "不习惯的", "空缺的"], ["惨淡的", "严寒的", "隐瞒", "尸体", "居住在", "尖叫", "不祥的", "麻木的", "斜靠", "诱使", "危险", "打赌"], ["昂贵的", "设计出", "每年的", "混合", "必不可少的", "才能", "说服", "最低限度", "典型的", "稀缺的", "可见的", "批发"], ["稠密的", "下降", "传阅", "消除", "巨大的", "潮湿的", "理论", "预测", "消失", "反派", "蒸气", "利用"], ["校园", "探索", "组装", "辩论", "逃避", "负担", "深入调查", "改革", "大多数", "主题", "传统", "农村的"], ["诈骗", "察觉", "客户", "方法", "全面的", "雇员", "欺骗", "缺陷", "忽视", "彻底的", "受欢迎的", "毫无疑问"], ["公开谴责", "胶囊", "阴沉的", "同意", "保护", "大规模的", "对…不满", "洪流", "骚扰", "推迟", "未预见的", "独特的"], ["业余爱好者", "笨重的", "夸大", "突出的", "明显的", "幸存", "不情愿的", "平庸的", "安全", "有效的", "古怪的", "多样性"], ["世纪", "挑战", "文件", "得出结论", "不理会", "来源", "缺少", "狂怒", "抵制", "微型的", "不可否认的", "附近"], ["女性化的", "灵活的", "竞争", "畏惧", "擅长", "众多的", "倾向", "男性化的", "威胁", "逐步增加", "低估", "获胜的"], ["荒谬的", "虚构作品", "频繁的", "一瞥", "冲突", "犹豫", "十年", "证据", "独自的", "近期的", "少数", "愿景"], ["废除", "足够的", "坦率的", "听得见的", "点燃", "减少", "禁止", "揭示", "污染", "人口", "城市的", "紧急的"], ["饥荒", "开始", "微光", "编辑", "朦胧的", "识别", "记者", "善于观察的", "坚持", "迁移", "使恢复", "船只"], ["重复项", "困惑的", "斗殴", "残酷的", "对手", "猛推", "竞争者", "处于劣势者", "恶毒的", "难管束的", "暴力的", "旋转的"], ["扩大", "随意的", "更改", "幸运的", "创新的", "追求", "成熟的", "先驱", "承诺", "修订", "神圣的", "一致同意的"], ["容量", "准确的", "谨慎的", "怀疑", "感激的", "自信的", "纤细的", "超过", "穿透", "刺穿", "显微镜", "广阔的"], ["成瘾者", "吸引力", "避免", "意识到的", "严厉的", "滋养", "数量", "小桶", "选择", "不幸", "警惕的", "悲惨的"], ["扫一眼", "经济实惠的", "糟糕的", "预算", "巧妙的", "敏捷的", "赞不绝口", "润滑", "鲁莽的", "操纵", "行人", "悲剧"], ["计算", "吸收", "充足的", "恰当的", "收获", "禁令", "估算", "配额", "恐慌", "威胁", "一小口", "不安的"], ["俘虏", "埋伏", "狼吞虎咽", "脆弱的", "浮现", "狡猾的", "公然反抗的", "锯齿状的", "兴旺", "徘徊", "死去", "活力"], ["绕路", "两难", "预料", "碰撞", "使困惑", "确认", "缓解", "优点", "恳求", "传送", "疲倦的", "核实"], ["逾期的", "剥夺", "承认", "受益人", "杀人行为", "公正", "配偶", "拒绝", "处罚", "看守", "不稳定的", "职业"], ["展示", "提取", "禁止", "欣然接受", "先前的", "继续进行", "很少", "合乎逻辑的", "部分的", "爬行动物", "预防措施", "英勇的"], ["厌恶", "激烈的", "权限", "考虑", "鼓励", "中立的", "嘲笑", "象征", "琐事", "怒视", "害虫", "哀号"], ["在国外", "崩塌", "建筑师", "逃亡者", "行李", "重婚", "羡慕", "灾难", "起诉", "挥霍", "穷人", "婚姻"], ["迫使", "令人惊叹的", "尴尬的", "指导", "招手", "背叛", "解渴", "安抚", "回应", "可能的", "创业项目", "说出"], ["耗尽", "停止", "虚弱的", "尽管", "扰乱", "严重程度", "迅速的", "草率的", "节俭的", "吝啬的", "君主", "团结"], ["审查删改", "灾难", "披露", "诱饵", "罪魁祸首", "过度的", "举例说明", "坚持", "晋升", "青少年的", "宣布非法", "营养不足的"], ["最终的", "称赞", "理解", "大错", "使恍惚", "豁免", "平息", "使残疾", "重复", "辛苦工作", "哀悼", "徒劳的"], ["描绘", "任命", "吸引", "地点", "新颖的", "季度", "引用", "居住者", "漫游", "道德", "终有一死的", "诗句"], ["肥沃的", "争议", "通勤者", "限制", "闲置的", "偶像", "玩笑", "疯子（贬义）", "爱国的", "平静无事的", "英勇", "静脉"], ["逃离", "减小", "同事", "苦恼", "神话", "象征", "提供", "忠诚", "提及", "最大限度", "折磨", "易受伤害的"], ["滥用", "阻碍", "含糊地说", "静音", "刺耳的", "快乐的", "讲座", "保留", "偏见", "一叠", "机智的", "自愿做"], ["候选人", "青少年", "男女合校的", "敏感的", "略读", "自发的", "彻底的", "温和的", "在…之前", "接种疫苗", "不整洁的", "用具"], ["电影院", "财务", "丢弃", "提升", "事件", "飙升", "静止的", "随后的", "获得", "彩票", "联系起来", "模糊的"], ["和谐", "仓促的", "非法的", "麻醉药", "及时的", "安抚", "同情的", "兑换", "暴风雨", "克制", "重新开始", "烧焦"], ["遵守（搭配by）", "故意的", "干旱", "逐渐减少", "留意", "继承人", "峰会", "剩余", "雄伟的", "叛徒", "统一", "破坏公物者"], ["沮丧的", "慈善", "淋透", "传记", "跪下", "顺从的", "蜂群", "退去", "骚动", "暴君", "摇晃", "裁决"], ["取消", "离开", "神职人员", "同时发生", "传染性的", "惯常的", "债务人", "字迹清楚的", "标语牌", "透明的", "烫伤", "发掘"], ["脊椎按摩师", "流行病", "市政的", "负面的", "危及", "肥胖", "障碍", "口头的", "放大", "养老金", "至关重要的", "通风"], ["自满的", "冷漠", "提名", "假释", "使康复", "停尸房", "潜力", "大量", "心事重重的", "垂直的", "黄蜂", "家具软包"], ["揭露", "修正", "剧烈的", "选票", "忍受", "冷落", "传说", "维护", "辞职", "深思", "码头", "愤怒"]],wordPages=[[[6, 6], [6, 160], [7, 7], [6, 6], [6, 6], [6, 6], [7, 7], [6, 6], [6, 6], [6, 6], [7, 7], [6, 6]], [[9, 9], [9, 161], [9, 9], [9, 9], [9, 201], [9, 161], [10, 10], [9, 9], [9, 9], [10, 10], [9, 9], [10, 10]], [[12, 12], [13, 13], [12, 12], [12, 12], [12, 12], [12, 12], [12, 12], [12, 12], [12, 12], [12, 12], [12, 12], [13, 13]], [[15, 15], [15, 15], [15, 15], [15, 15], [16, 163], [15, 15], [15, 15], [16, 16], [16, 16], [15, 15], [15, 15], [15, 15]], [[18, 18], [18, 18], [18, 18], [18, 18], [18, 18], [18, 18], [19, 19], [19, 19], [18, 18], [18, 18], [18, 18], [18, 18]], [[22, 22], [21, 21], [22, 22], [21, 21], [22, 22], [21, 21], [21, 21], [21, 21], [21, 21], [21, 21], [21, 21], [21, 21]], [[26, 26], [26, 26], [27, 27], [26, 26], [26, 26], [26, 26], [26, 26], [26, 26], [27, 27], [26, 26], [27, 27], [26, 26]], [[29, 29], [30, 30], [29, 29], [29, 29], [30, 30], [29, 29], [30, 30], [29, 29], [29, 29], [29, 29], [29, 29], [29, 29]], [[32, 32], [33, 33], [32, 32], [32, 32], [32, 32], [33, 33], [32, 32], [32, 32], [32, 32], [33, 33], [32, 32], [32, 32]], [[35, 35], [36, 36], [35, 35], [35, 35], [35, 35], [36, 36], [35, 35], [35, 35], [35, 35], [35, 35], [35, 35], [36, 36]], [[39, 39], [39, 39], [38, 38], [38, 38], [39, 39], [38, 38], [38, 38], [38, 38], [38, 38], [38, 38], [39, 39], [38, 38]], [[41, 41], [42, 42], [41, 41], [42, 42], [41, 41], [42, 42], [41, 41], [41, 41], [41, 41], [41, 41], [41, 41], [41, 41]], [[46, 46], [46, 64], [47, 170], [47, 170], [47, 64], [46, 169], [46, 46], [46, 46], [46, 169], [46, 64], [46, 169], [46, 46]], [[49, 49], [50, 50], [49, 49], [49, 49], [49, 49], [50, 50], [49, 49], [50, 50], [49, 49], [49, 49], [49, 49], [50, 50]], [[52, 52], [52, 52], [52, 52], [53, 53], [53, 53], [52, 52], [52, 52], [53, 53], [52, 52], [52, 52], [52, 52], [53, 53]], [[55, 55], [55, 55], [56, 56], [55, 55], [56, 56], [56, 56], [55, 55], [55, 55], [55, 55], [55, 55], [56, 56], [55, 55]], [[58, 58], [58, 58], [58, 58], [58, 58], [59, 59], [58, 58], [59, 59], [58, 58], [59, 59], [58, 58], [58, 58], [58, 58]], [[61, 61], [62, 62], [61, 61], [61, 61], [62, 62], [61, 61], [62, 62], [62, 62], [61, 61], [61, 61], [61, 61], [61, 61]], [[66, 66], [66, 66], [66, 66], [67, 67], [66, 66], [67, 67], [66, 66], [66, 66], [67, 67], [67, 67], [66, 66], [66, 66]], [[70, 70], [69, 69], [70, 70], [69, 69], [69, 69], [69, 69], [69, 69], [69, 69], [70, 70], [69, 69], [69, 69], [69, 69]], [[72, 72], [72, 72], [72, 72], [72, 72], [73, 73], [72, 72], [73, 73], [72, 72], [72, 72], [73, 73], [72, 72], [72, 72]], [[75, 75], [75, 75], [75, 75], [76, 76], [76, 76], [75, 75], [75, 75], [24, 24], [76, 76], [75, 75], [76, 76], [75, 75]], [[78, 78], [78, 78], [43, 43], [79, 79], [78, 78], [78, 78], [78, 78], [78, 78], [79, 79], [78, 78], [78, 78], [79, 79]], [[81, 81], [81, 81], [82, 82], [81, 81], [81, 81], [82, 82], [81, 81], [82, 82], [82, 82], [81, 81], [81, 81], [81, 81]], [[86, 86], [87, 87], [86, 86], [86, 86], [86, 86], [87, 87], [87, 87], [86, 86], [87, 87], [86, 86], [86, 86], [86, 86]], [[89, 89], [89, 89], [89, 89], [89, 89], [90, 90], [89, 89], [89, 89], [90, 90], [90, 90], [89, 89], [89, 89], [89, 89]], [[92, 92], [92, 92], [92, 92], [92, 92], [92, 92], [92, 92], [92, 92], [92, 92], [93, 93], [93, 93], [93, 93], [92, 92]], [[95, 95], [95, 95], [95, 95], [96, 96], [96, 96], [95, 95], [95, 95], [96, 96], [95, 95], [96, 96], [95, 95], [95, 95]], [[98, 98], [98, 98], [98, 98], [98, 98], [98, 98], [98, 98], [98, 100], [98, 98], [99, 99], [98, 98], [98, 98], [99, 99]], [[101, 101], [101, 101], [102, 102], [101, 101], [101, 101], [101, 101], [101, 101], [101, 101], [102, 102], [102, 102], [101, 101], [102, 102]], [[107, 107], [106, 106], [106, 106], [106, 106], [106, 106], [106, 106], [106, 106], [107, 107], [106, 106], [107, 107], [106, 106], [107, 107]], [[109, 109], [109, 109], [110, 110], [109, 109], [109, 109], [109, 109], [104, 104], [110, 110], [109, 109], [109, 109], [110, 110], [109, 109]], [[112, 112], [112, 112], [113, 113], [113, 113], [112, 112], [112, 112], [112, 112], [113, 113], [112, 112], [113, 113], [112, 112], [112, 112]], [[115, 115], [115, 115], [115, 115], [116, 116], [115, 115], [115, 115], [115, 115], [116, 116], [115, 115], [116, 116], [116, 116], [116, 116]], [[118, 118], [118, 118], [118, 118], [118, 118], [118, 118], [118, 118], [119, 119], [119, 119], [118, 118], [118, 118], [119, 119], [118, 118]], [[122, 122], [121, 121], [122, 122], [122, 122], [121, 121], [121, 121], [121, 121], [121, 121], [121, 121], [122, 122], [121, 121], [121, 121]], [[126, 126], [126, 126], [126, 126], [126, 128], [127, 127], [126, 126], [127, 127], [126, 128], [126, 126], [126, 126], [127, 127], [126, 126]], [[129, 129], [130, 130], [129, 129], [129, 129], [129, 129], [129, 129], [129, 129], [130, 130], [129, 129], [130, 130], [129, 129], [130, 130]], [[132, 132], [132, 132], [132, 132], [132, 132], [132, 132], [133, 133], [132, 132], [132, 132], [132, 132], [133, 133], [133, 133], [132, 132]], [[135, 135], [135, 135], [136, 136], [135, 135], [135, 135], [135, 135], [135, 135], [136, 136], [135, 135], [136, 136], [136, 136], [135, 135]], [[138, 138], [139, 139], [138, 138], [138, 138], [138, 138], [138, 138], [138, 138], [138, 138], [139, 139], [138, 138], [138, 138], [139, 139]], [[141, 141], [142, 142], [141, 141], [142, 142], [141, 141], [141, 141], [141, 141], [141, 141], [141, 141], [141, 141], [142, 142], [141, 141]]];
const tracks=[['语法与介词','Grammar & prepositions',3],['中式英语纠正','Natural English',2],['商务、技术与 AI','Business, tech & AI',6],['高情商沟通与决策','Tact & decisions',7],['面试素材复用','Interview stories',1]]
const courseRows=[
`1–10|I usually review tickets, but today I ___ the dashboard. (test)|am testing|今天临时进行的任务|An activity in progress today
11–17|I ___ the report when the alert came in. (read)|was reading|过去被打断的动作|An action in progress when interrupted
18–22|We work remotely now, but last year we ___ on site. (work)|worked|已结束的时间段|A finished time period
23–28|I ___ on this issue for two hours and I’m still investigating. (work)|have been working|强调持续过程|Emphasise the ongoing activity
29–30|We ___ the pilot last Tuesday. (launch)|launched|有明确的过去时间|A specific past date
31–34|How long ___ you known the client?|have|状态延续到现在|A state continuing up to now
35–36|Since I joined, the team ___ three tools. (build)|has built|从入职到现在，团队作整体|Count results to date. Treat the team as one unit
37–42|I ___ the job twice so far. (run)|have run|截至现在的次数|Count up to the present
43–46|By the time I joined, they ___ the issue. (fix)|had fixed|过去两个动作中更早的一个|The earlier of two past actions
47–51|We ___ copy every field manually, but now it’s automatic.|used to|过去常做而现在已改变|A past habit that has changed
52–53|How many requests ___ you handled this week so far?|have|本周尚未结束|An unfinished week
54–58|The next scheduled session ___ at noon tomorrow. (start)|starts|按固定时刻表|Use the timetable form
59–63|We’re ___ to test this with one team first.|going|已经有的计划|An existing intention
64|I’ll call you when the upload ___. (finish)|finishes|将来时间从句的时态|Time clause referring to the future
65–66|Will you ___ to access the file from home?|be able|将来能否做到|Ability after a future auxiliary
67–68|We ___ need more time. I’m not sure. (m…t)|might|没有把握的推测|A tentative possibility
69–72|That ___ be the final report. It’s dated last year. (c…)|can’t|强烈的否定推断|A negative deduction
73–78|You ___ share this password with anyone. (must)|must not|明确禁止|A prohibition
79–82|You don’t ___ to attend. It’s optional.|have|没有义务|No obligation
83–85|We should ___ checked the figures earlier.|have|对过去的遗憾|A missed action in the past
86–87|The file may ___ been moved.|have|推测过去发生的事|A possibility about the past
88–93|If we had more time, we ___ test another version. (w…)|would|现在的假设|An imagined present situation
94–97|If we ___ known earlier, we would have paused the launch.|had|过去未实现的条件|An unreal past condition
98–99|If it ___ again, I’ll call you. (fail)|fails|可能发生的条件|A realistic future condition
100–102|I wish I ___ asked that question yesterday.|had|后悔昨天没问|Regret about yesterday
103–113|The report ___ every Monday. (send)|is sent|报告接受动作|The report receives the action
114–115|We had the figures ___ independently. (check)|checked|请别人完成这项核对|Arrange for someone else to do the work
116–120|When ___ the outage start yesterday?|did|过去时疑问句|Past question with a base verb
121–131|Do you know where ___ stored? (the files / are)|the files are|间接问句的语序|Statement order inside a question
132–137|We agreed ___ the pilot. (extend)|to extend|动词后接不定式|An infinitive after agreement
138–140|Thanks for ___ this. (flag)|flagging|介词后的动作|Verb after a preposition
141|I’m used to ___ across time zones. (work)|working|已经习惯的事情|Something familiar now
142|I look forward to ___ from you. (hear)|hearing|这里的 to 是介词|Here to is a preposition
143|We avoided ___ the same work twice. (do)|doing|避免做某事|Use a gerund after avoid
144–148|Could you give me a ___ of advice?|piece|不可数名词的量词|A single unit of advice
149–151|We need ___ API key.|an|听首字母的发音|The first sound is a vowel
152–154|I sent you a link. Did ___ link work?|the|第二次指同一事物|Mentioning the same item again
155–159|How ___ feedback did we get?|much|不可数名词|An uncountable noun
160–163|The colleague ___ helped me is based in Cork. (w…)|who|关系词指人|A relative pronoun for a person
164–165|Please explain the issue ___. (clear)|clearly|修饰动作|Modify a verb
166–168|This version is ___ than the last one. (fast)|faster|比较两个版本|Compare two versions
169–172|We ___ check the logs before a release, without exception. (a…s)|always|频率副词在实义动词前|Place frequency before the main verb
173–175|The review starts ___ noon on Friday.|at|准确时刻|A precise time
176–177|The link is ___ the bottom of the page.|at|页面上的位置|A position on a page
178–179|We discussed the changes ___ email.|by|用某种沟通方式|A communication channel
180–182|This depends ___ the client’s approval.|on|取决于|A dependency
183–200|I’ll follow ___ with the supplier tomorrow.|up|联系对方跟进|Contact someone again
183–200|We need to rule ___ a configuration error.|out|排除一种可能|Eliminate a possible cause`,
`1–3|Please help me to have a look at it.|Could you take a look at this?|简化请求，说明看什么|Make one direct request
1–3|I have a good news for you.|I have some good news for you.|消息不可数|News is uncountable
1–3|I very agree with you.|I completely agree with you.|用程度副词修饰动词|Use an adverb of degree
2|I will reply you tomorrow.|I’ll reply to you tomorrow.|回复对象前需要介词|Mark the recipient
2|Let’s discuss about the issue.|Let’s discuss the issue.|动词直接接宾语|Use a direct object
2|Please explain me the reason.|Could you explain the reason to me?|先说内容再说对象|Put the explanation before the recipient
2|Can you introduce me the system?|Could you walk me through the system?|请同事演示操作|Ask for a guided demo
2|This is my first time to do this.|This is my first time doing this.|第一次做某事|Use an -ing form
3|Regarding this issue, my suggestion is that we should wait.|I suggest we wait.|先讲建议|Lead with the recommendation
3|There are three points I want to say.|I’d like to cover three points.|为发言预告结构|Preview the structure
6|A decision was made by us to delay the launch.|We decided to delay the launch.|主动说明决策人|Name the decision maker
6|The issue will be checked by me.|I’ll check the issue.|主动承担任务|Own the action
7|We need UAT. Explain it to a new colleague.|We need users to test the system before we release it.|解释缩写的实际作用|Explain the purpose without jargon
10|We had a meeting and discussed a lot. The launch moved to Friday.|We moved the launch to Friday.|经理先听结论|Give the decision first
17–19|Today I will introduce you our dashboard.|Let me walk you through this demo.|沿用熟悉的开场|Use your familiar demo opening
20|As you can see there are many things here.|Start with the filters at the top.|明确第一眼看哪里|Point to a starting place
21–23|The blue one is more higher.|The blue bar is higher.|说清对象，只用一次比较级|Name the visual and use one comparative
24–25|This page mainly is for checking every day.|Use this page for daily checks.|从听众的动作开始|Start with the user’s action
26|I will repeat again the same thing.|Let me repeat that.|删除重复含义|Remove redundancy
27–28|Can you listen to my voice?|Can you hear me?|检查会议音频|Check the audio
29|Please see the below chart.|Please look at the chart below.|方位词放在名词后|Place the location after the noun
30|I don’t know how to answer you now.|I’ll check and get back to you by noon.|承认未知，给时间|Commit to a follow-up time
30|What’s your meaning?|Could you clarify what you mean?|礼貌请求澄清|Ask for clarification politely
31|Your presentation has some problems.|Could you explain the chart before moving on?|用具体建议反馈|Give one actionable request`,
`2|Explain the business problem without naming a tool.|People enter the same details twice. We want them to enter them once.|谁重复了什么|Who repeats which action?
2|Ask how a customer deals with exceptions today.|Could you walk me through the last exception you handled?|从上一次具体事件开始|Start with a real incident
2|Clarify ownership before delivery.|Who signs off on the workflow, and who supports it after launch?|区分验收和维护|Separate acceptance from support
2|Explain scope to a sponsor.|The pilot covers one team. We’ll review the results before expanding.|范围和下一步|Scope and next decision
3|Explain an API to a business user.|It lets the two systems exchange information without someone copying it.|系统之间的信息流|Describe the information flow
3|Explain a data pipeline in plain English.|We collect the records, check them and load them into the report.|来源、检查、去向|Source, checks, destination
3|Explain why two dashboards disagree.|One counts new requests. The other counts completed requests.|说清指标口径|Define each metric
3|Describe how to prevent duplicate records.|Before creating a task, we check whether its request ID already exists.|唯一标识和检查顺序|Identify the key and the check
3|Explain a retry to a client.|If the first attempt fails, the system tries again after a short wait.|失败后会发生什么|Explain recovery
3|Explain a rollback to a manager.|We can switch back to the last working version if this release fails.|如何恢复服务|Describe service recovery
3|Explain least privilege.|Each person gets only the access needed for their work.|谁需要什么权限|Connect access to tasks
3|Explain model hallucinations.|The model can give a convincing answer that the source doesn’t support.|可信的语气和证据的区别|Confidence versus evidence
3|Explain retrieval in an AI assistant.|The assistant looks up relevant documents before drafting a reply.|先查资料再回答|Lookup before drafting
3|Describe a human review step.|The tool suggests a name. The reviewer can edit or reject it.|谁有最终决定权|Who has final say?
3|Explain latency without jargon.|It’s the time between sending a request and getting a response.|从哪一刻到哪一刻|Name the start and end
3|Explain an AI agent’s limits.|It can draft the message, but a person must approve it before it goes out.|可做的动作和审批点|Actions and approval
4|Ask what success means for a pilot.|How much time should we save per request for this to be worth scaling?|给单位，不虚构目标|Use a unit and ask for the target
4|Explain why a demo is insufficient.|The demo shows one path. We still need to test exceptions with real users.|正常流程和边界情况|Happy path and exceptions
4|Compare build and buy.|Buying may be faster. Building gives us more control over the workflow.|时间与控制权|Time and control
4|Propose a model evaluation.|Let’s test both models on the same cases and compare errors and cost.|固定样本和比较维度|Same cases, explicit measures
5|Describe a learning milestone.|By Friday I’ll be able to demo one complete workflow and explain its failure cases.|明确时间与可验证结果|Give a date and observable output
6|Turn a project into interview evidence.|I can show the original workflow, what I changed and how I tested it.|原流程、贡献和验证|Before, change, test
6|Explain ROI when savings are unverified.|We’ll compare time saved with operating costs before claiming a return.|区分目标与已知结果|Distinguish estimates from results
7|Ask an engineer about a client-facing role.|How much time do you spend with customers compared with building the solution?|了解岗位真实分工|Ask about the split of responsibilities`,
`4|A release failed. Tell your manager before you know the cause.|The release failed. We’re checking the impact. I’ll update you in an hour.|事实、未知、下次更新|Fact, uncertainty, update time
4|A client wants a guarantee you cannot give.|I can confirm the test date. I’ll confirm delivery once we have the results.|区分能承诺和不能承诺的部分|Commit only to what you control
4|A workaround hides a recurring issue. Push for a fix.|The workaround buys us time. Can we assign someone to fix the cause this week?|短期措施与责任人|Temporary relief and ownership
4|Your own estimate was wrong. Take responsibility.|I underestimated the testing effort. I’ll include a separate test estimate next time.|说具体改进|Own a specific change
5|A colleague interrupts your work repeatedly. Set a boundary.|Could you send the changes in one message? I’ll review them at three.|给渠道与时间|Offer a channel and a time
5|A senior stakeholder bypasses the agreed process.|I understand the urgency. Can we record the request so the team can track the decision?|承认紧急性，保留记录|Acknowledge urgency and keep a record
5|A new teammate keeps making the same mistake.|Let’s walk through one example together. Then you can try the next one.|先示范再独立做|Demonstrate and hand over
5|Two people think the other owns approval.|Could we name one approver today and record the decision?|提出明确的分工请求|Ask for one owner
6|Ask for more decision authority in a one-on-one.|If I’m accountable for delivery, could we agree on which decisions I can make independently?|责任与权限配对|Match authority with accountability
6|Ask about promotion without demanding a title.|What results would show that I’m ready for the next level?|询问可观察标准|Ask for observable criteria
6|A teammate takes credit for shared work.|I’m glad the team delivered. I’d also like to clarify my role in building the workflow.|肯定共同成果，明确贡献|Credit the team and name your contribution
6|Two managers set conflicting deadlines.|I can meet one deadline this week. Could we agree on which comes first?|说明容量，要求排序|State capacity and request a decision
7|An investor asks why customers would pay.|We’ve seen repeat use. The next test is whether those users will pay for continued access.|假设有复用数据，区分使用和付费|Assume repeat use. Separate it from willingness to pay
7|A sponsor wants to scale after one demo.|I’d start with a small pilot and agree on a threshold for expanding.|提供可逆的下一步|Offer a reversible step
7|Your team wants certainty during an outage.|We don’t have a recovery time yet. Our next update is at four.|别编造恢复时间|Give an update time without inventing a fix
7|Defend a decision to pause an AI launch.|We found errors in high-impact cases. I recommend we pause until those cases pass review.|风险与恢复条件|State risk and restart criteria
8|An experiment failed. Protect learning and accountability.|We stayed within budget but missed the target. Let’s review what we learned before another trial.|预算、结果、复盘|Budget, outcome, review
8|A customer requests a one-off feature.|Could we first check whether other teams share that need? It would affect ongoing support.|客户价值与维护成本|Demand and maintenance cost
8|Sales and engineering blame each other.|Could each team describe the other team’s constraint before we decide?|交换视角|Invite a change of perspective
8|A buyer asks if you would sell your business.|I’d weigh the offer against what we could achieve independently and what it means for customers.|独立增长与客户影响|Independence and customer impact`,
`1|Introduce yourself in 30 seconds.|I work in automation. My background in operations helps me spot repetitive tasks.|当前岗位、过去经历、价值|Role, background, value
2|Connect one requirement to a project.|You need someone who can explain data. I presented a dashboard to business users.|岗位要求、证据|Requirement, evidence
3|Describe an improvement without inventing savings.|I replaced manual copying with an automated step. I’d measure the time saved per request.|改动、验证方式|Change, measurement
4|Explain a difficult delivery choice.|We had limited time. I prioritised testing and proposed moving the optional feature.|限制、取舍、行动|Constraint, choice, action
5|Explain a disagreement without blaming anyone.|We disagreed on scope. I asked both teams to agree on the minimum needed for launch.|分歧、共识|Disagreement, common ground
6|Describe a weakness and a change.|I used to rely on long scripts. Now I practise with three keywords.|过去行为、纠正动作|Past behaviour, correction
7|Explain why you want to move roles.|I’d like to work more closely with customers and own delivery from discovery to launch.|下一步想承担什么|Future responsibility
8|Close an interview with a useful question.|What would you want me to deliver in the first three months?|具体时间和成功标准|Time frame and expected impact`].map(t=>t.split('\n').map(l=>l.split('|')))
const grammarNotes=`usually 描述常态，today 强调暂时任务，用 am 加现在分词。|Use the simple present for a routine and am plus -ing for a temporary task.
较长的背景动作用 was 加现在分词，打断它的事件用过去式。|Use past continuous for the background action and simple past for the interruption.
last year 是已结束的过去时间。|Last year is a finished period, so use simple past.
for 加时长且仍在继续，用 have been 加现在分词。|Use have been plus -ing to emphasise duration up to now.
last Tuesday 明确指过去的某一天，用过去式。|A named past day calls for simple past.
know 表示状态，通常用 have known。|Know describes a state. Use have known for duration.
since 给出起点，强调截至目前已完成的数量。|Since marks the starting point. Use present perfect for the completed total.
run 的过去分词仍是 run，so far 指截至目前。|The participle of run is run. So far links past actions to now.
修复早于加入，用 had 加过去分词标明顺序。|Past perfect places the fix before the later past event.
used to 后接原形，表示过去常做而现在不再做。|Used to plus a base verb describes a discontinued habit.
this week so far 指还没结束的时间段。|Present perfect fits an unfinished time window.
固定日程可用一般现在时，session 是单数。|Timetables take the simple present. Session is singular.
be going to 加动词原形，说明已有计划。|Be going to plus a base verb expresses an existing plan.
将来的时间从句用一般现在时，主句用 will。|Use present simple after when for the future event.
will 后用原形 be，able 后接 to 加原形。|Use will be able to for future ability.
might 后接原形，传达不确定性。|Might plus a base verb expresses uncertainty.
can’t be 表示根据证据推断不可能。|Can’t be expresses a strong negative deduction.
must not 是禁止。don’t have to 表示没有义务。|Must not forbids an action. Don’t have to makes it optional.
don’t have to 表示可以自行选择。|Don’t have to means attendance is optional.
should have 加过去分词表示当初应该做。|Should have plus a participle expresses hindsight.
may have been 加过去分词，把过去推测和被动结合起来。|May have been plus a participle describes a possible past passive event.
假设现在有更多时间，用 would 加原形讲结果。|Use would plus a base verb for an imagined result.
对过去做相反假设，if 从句用 had 加过去分词。|Use past perfect for an unreal past condition.
现实可能发生的条件用一般现在时，it 后动词加 s。|Present simple in the condition, with an -s for it.
wish 后用过去完成时，表示对过去的遗憾。|Use past perfect after wish for past regret.
每周发生的被动动作，用 is 加过去分词。|A repeated passive action takes is plus a participle.
have 加宾语加过去分词，表示安排别人做。|Have plus object plus participle describes arranging a service.
did 已经表达过去，后面的 start 保持原形。|Did marks past time, so start stays in the base form.
间接问句把主语放在 are 前。|Put the subject before are in the embedded question.
agree to do 表示同意采取行动。|Agree takes a to-infinitive for a proposed action.
for 是介词，后接动名词，flag 双写 g。|Use a gerund after for. Double the final g in flagging.
be used to doing 表示习惯了。used to do 表示过去常常。|Be used to doing means accustomed to. Used to do describes a past habit.
look forward to 中的 to 是介词，所以用 hearing。|The to in look forward to is a preposition, so use hearing.
avoid 后用动名词。|Avoid takes an -ing form.
advice 不可数，用 a piece of 表示一条。|Advice is uncountable. One suggestion is a piece of advice.
API 的第一个音是元音，所以用 an。|API starts with a vowel sound, so use an.
第二次提及同一链接时，双方都知道是哪一个。|The identifies the link both speakers now know.
feedback 不可数，用 much。|Use much for uncountable feedback.
who 指人，在从句中作主语。|Who stands for a person and acts as the subject.
clearly 是副词，修饰 explain。|Clearly modifies the verb explain.
fast 的比较级直接加 er。|Add -er to fast to compare two versions.
频率副词通常放在普通动词前。|Frequency adverbs usually come before a main verb.
at 指时刻，on 指具体某天。|Use at for a time and on for a day.
at the bottom of 表示某一位置。|At the bottom of identifies a position.
by 加通信方式，指用什么渠道。|By introduces the communication channel.
depend on 后接决定结果的条件。|Depend on introduces a condition affecting the outcome.
follow up with someone 表示随后联系某人。|Follow up with someone means contact them again.
rule out 表示排除一种解释。|Rule out means eliminate a possible explanation.`.split('\n').map(s=>s.split('|'))
