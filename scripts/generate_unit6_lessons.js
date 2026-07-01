const fs = require("fs");
const path = require("path");

const root = process.cwd();

const lessons = [
  {
    unit: "第6单元 快速遍历数据",
    folder: ["第6单元 快速遍历数据", "第21课 鸡兔同笼巧计算"],
    title: "第21课 鸡兔同笼巧计算",
    bigIdea: "枚举法是一种把有限范围内的所有可能逐个检查，直到找到符合条件答案的算法思想；计算机因为速度快、不怕重复，特别适合执行这种方法。",
    companion: "枚举侦探",
    knowledgeTree: [
      ["鸡兔同笼问题", "头数与脚数、假设全鸡/全兔、公式推导"],
      ["枚举法/遍历法", "确定范围、逐个尝试、检查条件"],
      ["循环结构实现", "while循环、if判断、break终止"],
      ["迁移应用", "韩信点兵、物不知数、积分组合问题"]
    ],
    activities: [
      {
        title: "活动一：猜猜我是谁——枚举法的智慧",
        file: "活动一：猜猜我是谁——枚举法的智慧.html",
        task: "任务：破译两位数字密码，体验一个一个尝试的过程。",
        focus: "手动枚举为什么慢？计算机为什么适合做重复尝试？",
        color: "翠绿色",
        knowledge: "枚举法的核心思想：遍历所有可能。"
      },
      {
        title: "活动二：鸡兔同笼实验室——假设法探究",
        file: "活动二：鸡兔同笼实验室——假设法探究.html",
        task: "任务：用假设全鸡或全兔的方法推导鸡兔数量。",
        focus: "公式里每一步代表什么？鸡和兔的公式怎样区分？",
        color: "天空蓝",
        knowledge: "鸡兔同笼的数学假设法与公式理解。"
      },
      {
        title: "活动三：遍历小侦探——模拟计算机枚举",
        file: "活动三：遍历小侦探——模拟计算机枚举.html",
        task: "任务：模拟计算机从一种可能开始循环检查脚数。",
        focus: "循环中每次做了什么？什么时候用 break 停止？",
        color: "橙色",
        knowledge: "用循环结构实现枚举：计算、判断、更新。"
      },
      {
        title: "活动四：我是算法工程师——新问题挑战",
        file: "活动四：我是算法工程师——新问题挑战.html",
        task: "任务：迁移枚举法解决韩信点兵、物不知数等新问题。",
        focus: "新问题中枚举范围和判断条件分别是什么？",
        color: "紫色",
        knowledge: "综合应用枚举法解决有限范围多条件问题。"
      }
    ],
    intro: {
      badge: "古题新解",
      title: "35个头、94只脚，鸡和兔到底各有多少？",
      text1: "鸡兔同笼看起来是数学题，其实也是一节非常适合理解算法的课。我们既可以用假设法快速计算，也可以让计算机把所有可能一个一个试出来。",
      text2: "本课挑战：从会算一道题，走向会描述一种可以迁移的问题解决方法。",
      image: ["img_stage1_chicken_rabbit.png", "鸡和兔在同一个笼子旁，学生拿着表格和放大镜观察头数脚数，马卡龙低饱和卡通风"],
      keywords: [
        ["🔢", "先把可能的鸡数从多少到多少列出来？", "范围"],
        ["🔍", "每一种可能都要检查什么条件？", "检查"],
        ["🔁", "为什么计算机可以一直重复试？", "循环"],
        ["✅", "找到答案后怎样让程序停下来？", "终止"]
      ],
      route: [
        ["1 体验枚举", "从猜密码开始体会“逐个尝试”。", "accent-green"],
        ["2 理解假设", "用全鸡或全兔推导数量。", "accent-amber"],
        ["3 搭建循环", "让计算机重复计算和判断。", "accent-indigo"],
        ["4 迁移挑战", "把方法用到新的古代数学问题。", "accent-teal"]
      ]
    },
    lectures: [
      lecture("theme-green", "活动一回收", "枚举法看起来笨，但它胜在稳定可靠", "枚举就是把可能答案按范围逐个列举，再逐个检查条件。", "img_stage3_enum.png", "密码锁、数字序列和计算机快速尝试的枚举过程示意图", [
        ["explain", "活动一里，你可能一下猜中，也可能试了很多次。随机猜靠运气，而枚举法更像一张清单：从10到99按顺序检查，漏掉的可能性更少。计算机不怕重复，所以适合把这种“笨办法”做得很快。"],
        ["def", "枚举法", "把问题中所有可能的答案一个一个列举出来，并逐个判断是否符合条件，直到找到正确答案。", [["确定范围", "例如两位密码是10到99。"], ["逐个尝试", "可以从10开始，也可以按规则改变候选值。"], ["检查条件", "每次判断是否满足题目要求。"]]],
        ["compare", "枚举不是乱猜，而是有秩序地覆盖所有可能", "按顺序试10、11、12……直到找到答案，每一步都可追踪。", "凭感觉输入几个数字，没中就换方向，很容易漏掉可能。", "枚举法的关键不是聪明猜中，而是保证不漏。"],
        ["flow", "枚举问题通常可以拆成这4步", ["定范围", "取候选", "验条件", "找到就停"], "当可能性有限、检查规则清楚时，枚举就是很合适的算法。"],
        ["quiz", "下面哪一句最符合枚举法？", "b", [["a", "先随便猜几个答案，碰运气。"], ["b", "把可能答案逐个列举并检查。"], ["c", "不用检查，直接写出结果。"]], "接下来我们回到鸡兔同笼，看看数学假设法如何更快得到答案。"]
      ]),
      lecture("theme-amber", "活动二回收", "假设法把差值变成了可计算的线索", "鸡兔同笼的公式来自“先假设一种极端情况，再看脚数差多少”。", "img_stage5_assumption.png", "鸡兔同笼假设全鸡和假设全兔的对比表格卡通图", [
        ["explain", "活动二中，如果假设35个头全是鸡，就只有70只脚；实际有94只脚，多出的24只脚说明有些鸡要换成兔。每换一只，脚数增加2只，所以兔子是24÷2=12只。"],
        ["def", "假设法", "先把所有对象假设成同一类，再根据实际差值和单个差值推算另一类对象数量。", [["全鸡假设", "脚数少了多少，就说明需要把鸡换成兔。"], ["全兔假设", "脚数多了多少，就说明需要把兔换成鸡。"], ["差值单位", "兔比鸡多2只脚，这是公式成立的核心。"]]],
        ["compare", "公式不能只背，要知道它在补什么差", "假设全鸡：兔=(实际脚数-头数×2)÷2。", "把鸡兔公式记反，或忘记每次变化是2只脚。", "理解“差值从哪里来”，比机械记公式更稳。"],
        ["flow", "用假设法解35头94脚", ["全鸡70脚", "实际多24脚", "每换一兔多2脚", "兔12鸡23"], "假设法快，但它依赖问题结构；换成更复杂条件时，枚举法仍然有用。"],
        ["quiz", "35头94脚，假设全鸡后多出的24只脚表示什么？", "c", [["a", "鸡太多了，需要再加鸡。"], ["b", "题目没有答案。"], ["c", "有12只鸡要换成兔。"]], "下一步让计算机模拟枚举，看看公式之外的通用做法。"]
      ]),
      lecture("theme-indigo", "活动三回收", "循环让计算机把枚举过程自动做完", "枚举程序每次循环都要完成：计算脚数、判断结果、更新候选值。", "img_stage7_loop_enum.png", "while循环枚举鸡兔数量的流程图，计算判断更新三步高亮", [
        ["explain", "活动三把枚举拆成单步执行：先设鸡=35、兔=0，算脚数；如果不是94，就让鸡少1、兔多1，再算一次。这个重复过程就是循环。"],
        ["def", "循环枚举", "用循环结构不断改变候选答案，并在每次循环中检查条件；条件满足时输出答案并结束循环。", [["初始值", "鸡=35，兔=0。"], ["循环体", "计算脚数并判断是否等于94。"], ["更新变量", "鸡减少1，兔增加1。"]]],
        ["compare", "break 的位置决定程序能否及时停下", "找到脚数等于94时立即输出并 break。", "找到答案后还继续循环，可能输出多余信息或浪费时间。", "循环不只要会开始，也要会正确结束。"],
        ["flow", "计算机枚举鸡兔同笼的核心流程", ["设初值", "算脚数", "if判断", "更新或break"], "每一轮都很简单，但重复执行后就能找到答案。"],
        ["quiz", "while循环中 break 的作用是什么？", "a", [["a", "立即结束当前循环。"], ["b", "让循环重新开始。"], ["c", "跳过所有判断。"]], "会写循环后，就能迁移到更多有范围、有条件的问题。"]
      ]),
      lecture("theme-teal", "活动四回收", "枚举法迁移的关键是重新找范围和条件", "新问题不一定有鸡和兔，但只要范围有限、条件明确，就可以枚举检查。", "img_stage9_transfer_enum.png", "韩信点兵与物不知数问题的范围条件检查思维图", [
        ["explain", "活动四的韩信点兵不是鸡兔同笼，但思路相通：先确定人数范围1000到1500，再检查除以3余2、除以5余4、除以7余6。范围和条件一清楚，枚举程序就能工作。"],
        ["def", "枚举迁移", "把枚举法用于新问题时，需要先确定候选范围，再把题目要求转化为可以检查的判断条件。", [["范围", "人数从1000枚举到1500。"], ["条件", "同时满足三个余数要求。"], ["结果", "找到满足所有条件的数再输出。"]]],
        ["compare", "不是所有问题都适合盲目枚举", "范围有限、条件清楚，计算机能快速检查。", "范围无限或条件模糊，枚举会失去方向。", "选择算法前，要先看问题特征。"],
        ["flow", "枚举迁移三步法", ["确定范围", "写出条件", "逐个检查", "输出答案"], "这套方法可以解决组合、余数、积分等多种有限范围问题。"],
        ["quiz", "韩信点兵问题中，最适合作为枚举条件的是哪一项？", "b", [["a", "士兵很多。"], ["b", "除以3、5、7分别有指定余数。"], ["c", "故事发生在古代。"]], "最后用一张知识图，把枚举法、假设法和循环实现连起来。"]
      ])
    ],
    summary: {
      title: "鸡兔同笼巧计算：从假设法到枚举法，再到循环实现",
      bullets: ["假设法用差值快速求解鸡兔数量。", "枚举法逐个检查所有可能，稳定可靠。", "循环结构让计算机自动完成重复检查。", "迁移应用时要先找范围，再写条件。"],
      map: [["1 问题条件", "头数、脚数、范围"], ["2 数学假设", "全鸡/全兔求差"], ["3 枚举遍历", "逐个候选检查"], ["4 循环实现", "计算、判断、更新、终止"], ["5 迁移应用", "余数与组合问题"]],
      homework: [["观察", "找一个生活中需要逐个检查的例子，说出它的枚举范围。"], ["改写", "把鸡兔同笼枚举过程写成4句自然语言算法。"], ["挑战", "设计一个“总次数和总分已知”的小游戏计分枚举题。"]],
      celebrate: "恭喜完成通关！你已经能用枚举法把复杂条件一步步查清楚。"
    }
  },
  {
    unit: "第6单元 快速遍历数据",
    folder: ["第6单元 快速遍历数据", "第22课 兔子增长有规律(1)"],
    title: "第22课 兔子增长有规律(1)",
    bigIdea: "递推算法是从已知初始数据出发，按照固定规律一步步推算未知数据的正向思维方法。",
    companion: "兔子农场观察员",
    knowledgeTree: [
      ["数据变化规律", "1、1、2、3、5、8的增长关系"],
      ["递推公式", "F[n]=F[n-1]+F[n-2]，n≥3"],
      ["循环结构", "从第3项开始重复计算到目标项"],
      ["综合应用", "跳台阶、棋子排列、图书增长"]
    ],
    activities: [
      { title: "活动一：活动1-兔子农场的秘密", file: "活动一：活动1-兔子农场的秘密.html", task: "任务：观察兔子农场每月数量变化，发现隐藏规律。", focus: "从第几个月开始，每个月数量来自哪两个月？", color: "草绿色", knowledge: "数据变化规律发现。" },
      { title: "活动二：活动2-递推公式实验室", file: "活动二：活动2-递推公式实验室.html", task: "任务：把兔子增长规律写成递推公式并尝试计算。", focus: "F[n]、F[n-1]、F[n-2]分别表示什么？", color: "天空蓝", knowledge: "递推公式建立与理解。" },
      { title: "活动三：活动3-循环结构工坊", file: "活动三：活动3-循环结构工坊.html", task: "任务：用循环结构快速算到第12个月。", focus: "循环变量为什么从3开始，到12结束？", color: "橙色", knowledge: "循环结构实现递推算法。" },
      { title: "活动四：活动4-递推算法大闯关", file: "活动四：活动4-递推算法大闯关.html", task: "任务：在跳台阶、路径等新场景中应用递推。", focus: "相同递推公式在新问题里初始值是否变化？", color: "紫色", knowledge: "递推算法综合应用。" }
    ],
    intro: {
      badge: "兔子农场开张",
      title: "兔子数量为什么会变成1、1、2、3、5、8？",
      text1: "如果只看数字，它像一串普通数列；如果放回兔子农场，就能看到“前两个月合起来影响下一个月”的增长规律。",
      text2: "本课挑战：从观察数据开始，建立递推公式，再让循环帮我们快速计算。",
      image: ["img_stage1_rabbit_farm.png", "兔子农场月份牌和兔子数量递增卡片，柔和绿色蓝色卡通风"],
      keywords: [["📅", "第1、2个月为什么不能直接套公式？", "初始值"], ["➕", "从第3个月开始怎样计算？", "相加"], ["📐", "怎样用字母表示规律？", "公式"], ["🔄", "算到第12个月为什么要用循环？", "循环"]],
      route: [["1 先观察", "看见每月数量变化。", "accent-green"], ["2 建公式", "把规律写成F[n]形式。", "accent-amber"], ["3 用循环", "重复计算到目标月份。", "accent-indigo"], ["4 会迁移", "解决跳台阶等新问题。", "accent-teal"]]
    },
    lectures: [
      lecture("theme-green", "活动一回收", "递推从观察规律开始，不是从公式开始", "从第3个月起，每个月兔子数量等于前两个月数量之和。", "img_stage3_pattern.png", "兔子月份卡片1到8，前两个月箭头相加得到下个月", [
        ["explain", "活动一让我们先看见数字变化：1月1对，2月1对，3月2对，4月3对，5月5对。真正重要的发现不是数字变大了，而是每个新数都和前两个数有关。"],
        ["def", "递推规律", "从已知数据出发，根据固定关系一步一步推出后续数据的规律。", [["已知起点", "1月=1，2月=1。"], ["固定关系", "后一个数=前两个数相加。"], ["逐步推出", "先算3月，再算4月，不能跳着来。"]]],
        ["compare", "递推不是随便增长，而是前后有依赖", "5月的5来自4月3和3月2相加。", "看到数字变大就以为每次加同一个数。", "递推要抓住“来自谁”，而不是只看“变大了”。"],
        ["flow", "发现兔子规律的观察路线", ["记录数据", "比较相邻项", "找前两项关系", "归纳规律"], "先让学生说出自己的发现，再用教师语言规范化。"],
        ["quiz", "1、1、2、3、5 后面应该是多少？", "c", [["a", "6"], ["b", "7"], ["c", "8"]], "知道规律后，我们就可以把它写成更简洁的递推公式。"]
      ]),
      lecture("theme-amber", "活动二回收", "递推公式是把规律压缩成一句精确语言", "F[n]=F[n-1]+F[n-2]表示第n项等于前两项之和。", "img_stage5_formula.png", "递推公式F[n]=F[n-1]+F[n-2]与月份对照表", [
        ["explain", "活动二里最容易卡住的是F[n]这种写法。其实它不是神秘符号，只是“第n个月兔子数量”的简写。比如n=6时，F[6]=F[5]+F[4]=5+3=8。"],
        ["def", "递推公式", "用符号表示递推关系：F[1]=1，F[2]=1，F[n]=F[n-1]+F[n-2]（n≥3）。", [["F[n]", "第n个月的兔子数量。"], ["F[n-1]", "上一个月的兔子数量。"], ["F[n-2]", "再前一个月的兔子数量。"]]],
        ["compare", "公式里的下标不能随便换", "算F[7]时，要用F[6]+F[5]。", "把F[7]写成F[6]+F[4]，漏掉紧邻前项。", "下标像月份位置，位置错了，结果就错。"],
        ["flow", "用公式计算第7个月", ["F[5]=5", "F[6]=8", "F[7]=8+5", "结果13"], "公式帮助我们把口头规律变成可计算步骤。"],
        ["quiz", "当n=5时，F[n-1]表示哪一项？", "b", [["a", "F[3]"], ["b", "F[4]"], ["c", "F[5]"]], "公式清楚后，就能让计算机用循环重复执行。"]
      ]),
      lecture("theme-indigo", "活动三回收", "循环结构把递推公式重复执行到目标月份", "前两项已知，所以循环通常从第3项开始。", "img_stage7_loop_fibonacci.png", "从n=3到n=12的循环递推流程图", [
        ["explain", "如果手算到第12个月，虽然能算，但容易漏项或算错。循环结构的作用是把同一句公式不断执行：n=3算F[3]，n=4算F[4]，一直到n=12。"],
        ["def", "循环递推", "把递推公式放入循环体中，让循环变量按顺序变化，从起始项一直计算到目标项。", [["起始值", "F[1]和F[2]已知，所以n从3开始。"], ["终止值", "要算第12个月，所以n到12结束。"], ["循环体", "执行F[n]=F[n-1]+F[n-2]。"]]],
        ["compare", "循环边界是递推程序最容易出错的地方", "n从3到12，一共计算10次。", "从1开始循环，会把已知初始值重复计算或覆盖。", "先问“哪些已知、哪些要算”，边界才清楚。"],
        ["flow", "循环计算第12个月", ["设F1=1,F2=1", "n从3开始", "计算F[n]", "n加1直到12"], "计算机不怕重复，适合处理这类有规律的数据。"],
        ["quiz", "为什么循环从n=3开始？", "a", [["a", "第1、2项已经作为初始值给出。"], ["b", "第3项最大。"], ["c", "循环只能从3开始。"]], "最后看看递推公式如何迁移到新的规律问题。"]
      ]),
      lecture("theme-teal", "活动四回收", "递推迁移时，要同时看公式和初始值", "有些问题公式相同，但初始条件不同，结果也会不同。", "img_stage9_rabbit_stairs_8.png", "可爱兔子面对8个台阶的跳台阶挑战图，本地资源相对路径引用", [
        ["explain", "活动四的跳台阶问题也满足F[n]=F[n-1]+F[n-2]，但初始条件变了：1级有1种跳法，2级有2种跳法。公式相同不代表结果完全相同。"],
        ["def", "递推迁移", "在新问题中寻找“当前结果由前面哪些结果推出”的关系，同时确定初始条件。", [["找规律", "当前项是否由前两项相加得到？"], ["定初值", "第1项、第2项分别是多少？"], ["算目标", "按顺序推到题目要求的位置。"]]],
        ["compare", "迁移不是照搬数字，而是照搬思路", "兔子增长和跳台阶都用前两项相加。", "把兔子问题的F[2]=1直接搬到跳台阶，导致结果错。", "公式和初始值要一起检查。"],
        ["flow", "解决递推新问题三步", ["找当前与前项关系", "确定初始条件", "逐步计算到目标"], "这三步能帮助学生从兔子问题走向更多生活数据问题。"],
        ["quiz", "跳台阶中F[1]=1、F[2]=2，那么F[3]是多少？", "b", [["a", "2"], ["b", "3"], ["c", "4"]], "总结时我们把“规律、公式、循环、迁移”串成一张图。"]
      ])
    ],
    summary: {
      title: "兔子增长有规律(1)：从数据观察到递推公式，再到循环计算",
      bullets: ["递推要从已知初始值出发。", "从第3项开始，每项等于前两项之和。", "F[n]=F[n-1]+F[n-2]能精确表达规律。", "循环能快速重复递推计算。"],
      map: [["1 初始值", "F[1]=1，F[2]=1"], ["2 发现规律", "后项来自前两项"], ["3 递推公式", "F[n]=F[n-1]+F[n-2]"], ["4 循环实现", "n从3到目标项"], ["5 迁移应用", "跳台阶等问题"]],
      homework: [["观察", "找一组有规律增长的数据，写出前6项。"], ["改写", "用自己的话解释F[n-1]和F[n-2]。"], ["挑战", "设计一个初始值不同但公式相同的递推小题。"]],
      celebrate: "恭喜完成通关！你已经能从数据里发现规律，并把它变成递推算法。"
    }
  },
  {
    unit: "第6单元 快速遍历数据",
    folder: ["第6单元 快速遍历数据", "第23课 兔子增长有规律(2)"],
    title: "第23课 兔子增长有规律(2)",
    bigIdea: "递推算法可以用自然语言、流程图和程序三种方式表达；清楚的流程图能帮助我们理解循环边界、变量更新和程序验证。",
    companion: "流程图指挥官",
    knowledgeTree: [
      ["斐波那契规律复习", "每项等于前两项之和"],
      ["递推公式深化", "初始值、目标项、下标含义"],
      ["流程图描述算法", "开始、处理、判断、输出、箭头"],
      ["程序验证与迁移", "列表、循环、跳台阶应用"]
    ],
    activities: [
      { title: "活动一：兔子农场的秘密", file: "活动一：兔子农场的秘密.html", task: "任务：改变初始值观察数列，确认不变的递推规律。", focus: "初始值变化后，什么变了？什么规律没有变？", color: "森林绿", knowledge: "斐波那契数列规律复习与扩展。" },
      { title: "活动二：递推工坊", file: "活动二：递推工坊.html", task: "任务：用公式计算指定月份，并调试错误结果。", focus: "公式里的下标和月份怎样对应？", color: "蓝紫色", knowledge: "递推公式的含义与调试。" },
      { title: "活动三：流程图指挥官", file: "活动三：流程图指挥官.html", task: "任务：认识流程图符号，补全递推算法流程图。", focus: "判断条件、处理步骤和输出分别放在哪种符号里？", color: "紫色", knowledge: "流程图与程序结构对应。" },
      { title: "活动四：斐波那契探险家", file: "活动四：斐波那契探险家.html", task: "任务：将递推思维迁移到跳台阶问题。", focus: "同样的递推公式，初始值为什么会不同？", color: "橙青色", knowledge: "递推思维综合迁移。" }
    ],
    intro: {
      badge: "从规律到表达",
      title: "知道公式之后，怎样把算法讲给计算机听？",
      text1: "上一课我们会算兔子数列了，这一课要进一步把递推过程画成流程图、读成程序，并用新问题检验理解是否真正稳固。",
      text2: "本课挑战：从会算，走向会画、会读、会验证。",
      image: ["img_stage1_flow_intro.png", "学生在黑板上把兔子递推公式画成流程图，旁边有代码卡片和月份表",],
      keywords: [["📌", "递推算法最先需要哪些初始数据？", "初值"], ["◇", "流程图中判断条件放在哪里？", "判断"], ["🔁", "循环里哪些步骤要反复做？", "循环体"], ["💻", "程序怎样验证流程图结果？", "验证"]],
      route: [["1 复习规律", "从兔子数列回到前两项相加。", "accent-green"], ["2 精准公式", "检查下标、初值和目标项。", "accent-amber"], ["3 画流程图", "用符号表达算法路线。", "accent-indigo"], ["4 程序迁移", "用代码和新场景验证理解。", "accent-teal"]]
    },
    lectures: [
      lecture("theme-green", "活动一回收", "初始值可以改变，但递推关系仍然要被看见", "递推问题要同时关注初始值和后续关系。", "img_stage3_initial_values.png", "多组初始值生成不同兔子数列但都由前两项相加", [
        ["explain", "活动一让我们改变初始值：1、1会得到1、1、2、3、5；2、2会得到2、2、4、6、10。数字变了，但从第3项开始都等于前两项之和。"],
        ["def", "初始条件", "递推算法开始时已经知道的前几项数据，是后续推算的出发点。", [["标准兔子", "F[1]=1，F[2]=1。"], ["变化数列", "初始值变，后续结果随之改变。"], ["不变关系", "仍然按前两项相加继续推。"]]],
        ["compare", "只看公式不看初值，会算出另一个问题的答案", "先写初始条件，再写递推公式。", "只记F[n]=F[n-1]+F[n-2]，忘记F[1]和F[2]。", "递推算法像接力赛，第一棒是谁非常重要。"],
        ["flow", "复习递推算法的两个核心零件", ["初始条件", "递推关系", "目标项", "逐步计算"], "这两个零件会在流程图和程序中反复出现。"],
        ["quiz", "如果F[1]=2，F[2]=3，那么F[3]是多少？", "c", [["a", "4"], ["b", "3"], ["c", "5"]], "下一步把这种关系写成更精确的公式和计算过程。"]
      ]),
      lecture("theme-amber", "活动二回收", "调试递推公式，要从下标对应开始", "F[n]表示第n项，不能把月份和列表位置混在一起。", "img_stage5_index_formula.png", "月份n、F[n]、F[n-1]、F[n-2]对照表", [
        ["explain", "活动二中，错误常常不是不会相加，而是把F[6]该用哪两项搞混了。算F[6]时，应当用F[5]+F[4]，也就是5+3=8。"],
        ["def", "下标对应", "递推公式中的n表示当前要计算的位置，n-1表示前一项，n-2表示再前一项。", [["当前项", "F[6]表示第6个月。"], ["前一项", "F[5]表示第5个月。"], ["再前项", "F[4]表示第4个月。"]]],
        ["compare", "递推调试要检查三件事", "初始值、公式、目标项都对，结果才可靠。", "只检查最后答案，不看中间哪一步算错。", "把每一步展开，是定位错误最快的方法。"],
        ["flow", "调试F[8]的计算链", ["F6=8", "F7=13", "F8=21", "检查来源"], "每个结果都要能说明来自哪两项。"],
        ["quiz", "F[8]=F[7]+F[6]，如果F[7]=13、F[6]=8，F[8]是多少？", "b", [["a", "20"], ["b", "21"], ["c", "22"]], "公式清楚后，我们就可以把计算路线画成流程图。"]
      ]),
      lecture("theme-indigo", "活动三回收", "流程图把递推算法画成一条可检查的路线", "流程图用不同符号表示开始、处理、判断、输出和流程方向。", "img_stage7_flowchart.png", "递推算法流程图：初始化、判断n<=12、计算、n+1、输出", [
        ["explain", "活动三中，流程图不只是好看，它能告诉我们程序怎样走：先初始化，再判断n是否小于等于12；如果是，就计算F[n]并让n加1；如果否，就输出结果。"],
        ["def", "流程图", "用规定图形和箭头表示算法步骤及执行顺序的图示方法。", [["椭圆形", "表示开始或结束。"], ["矩形", "表示处理或计算。"], ["菱形", "表示判断条件。"]]],
        ["compare", "流程图里漏掉n=n+1，会发生什么？", "每轮计算后n加1，循环能逐步走向结束。", "n不变化，判断条件永远成立，可能无限循环。", "更新变量是循环流程中非常关键的一步。"],
        ["flow", "递推流程图的主干", ["开始", "初始化", "判断n≤12", "计算并更新", "输出结束"], "流程图能帮助我们提前发现循环边界和更新步骤的问题。"],
        ["quiz", "流程图中的菱形通常表示什么？", "a", [["a", "判断条件"], ["b", "输出结果"], ["c", "普通计算"]], "最后把流程图思想迁移到跳台阶，检验是否真正理解递推。"]
      ]),
      lecture("theme-teal", "活动四回收", "递推不是兔子专属，它是一种可以迁移的建模方法", "跳台阶也能用递推：到第n级可以从n-1级或n-2级跳来。", "img_stage9_stairs.png", "跳台阶问题中从n-1和n-2台阶到达第n台阶的路径图", [
        ["explain", "活动四的跳台阶问题看似和兔子无关，但到达第n级只有两种来源：从n-1级跳1级，或从n-2级跳2级。因此跳法数也等于前两项之和。"],
        ["def", "递推建模", "把新问题转化为“当前结果由哪些较小结果组成”的过程。", [["找来源", "到第n级可以来自第n-1级和第n-2级。"], ["定初值", "1级1种，2级2种。"], ["写公式", "F[n]=F[n-1]+F[n-2]。"]]],
        ["compare", "同公式，不同初始值，答案会不同", "跳台阶F[1]=1，F[2]=2。", "直接套兔子F[2]=1，会少算一种跳法。", "迁移时要先理解情境，再写公式。"],
        ["flow", "跳台阶递推思路", ["枚举小规模", "发现来源", "确定初值", "递推到目标"], "从小规模出发，是建立递推模型的稳妥方法。"],
        ["quiz", "跳台阶中，F[2]=2的原因是什么？", "c", [["a", "因为有两只兔子。"], ["b", "因为公式规定必须是2。"], ["c", "2级可分成1+1或直接跳2级两种方法。"]], "总结页将把自然语言、流程图和程序验证连成完整链条。"]
      ])
    ],
    summary: {
      title: "兔子增长有规律(2)：用流程图和程序把递推算法说清楚",
      bullets: ["初始值和递推公式必须同时明确。", "流程图能直观呈现循环判断与更新。", "程序验证要关注下标、边界和输出。", "递推思维能迁移到跳台阶等新问题。"],
      map: [["1 初值复习", "先确定已知项"], ["2 公式调试", "检查下标对应"], ["3 流程图", "符号化表达算法"], ["4 程序验证", "循环计算并输出"], ["5 迁移建模", "跳台阶等新问题"]],
      homework: [["观察", "找一个流程图符号，说出它在算法中的作用。"], ["改写", "把计算F[8]的过程画成简易流程图。"], ["挑战", "为跳台阶问题写出自然语言算法和递推公式。"]],
      celebrate: "恭喜完成通关！你已经能用流程图和程序思维表达递推算法。"
    }
  }
];

function lecture(theme, eyebrow, h2, conclusion, image, imagePrompt, pages) {
  return { theme, eyebrow, h2, conclusion, image, imagePrompt, pages };
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function prdFor(lesson) {
  const activityRows = lesson.activities.map((a, i) => `| 活动${i + 1} | ${a.title} | ${a.file} | ${a.knowledge} | ${a.color} |`).join("\n");
  const tree = lesson.knowledgeTree.map(([a, b]) => `   ├─ ${a}：${b}`).join("\n");
  const overview = [
    ["1", "情景导入", "主课件自建", "3-4分钟", "中"],
    ["2", "活动一", lesson.activities[0].file, "5-8分钟", "中"],
    ["3", "知识讲解一", lesson.lectures[0].h2, "5-6分钟", "高"],
    ["4", "活动二", lesson.activities[1].file, "6-8分钟", "中"],
    ["5", "知识讲解二", lesson.lectures[1].h2, "5-6分钟", "高"],
    ["6", "活动三", lesson.activities[2].file, "6-9分钟", "中"],
    ["7", "知识讲解三", lesson.lectures[2].h2, "5-7分钟", "高"],
    ["8", "活动四", lesson.activities[3].file, "6-10分钟", "中"],
    ["9", "知识讲解四", lesson.lectures[3].h2, "5-7分钟", "高"],
    ["10", "总结拓展", "核心概括、知识脉络图、课后作业", "4-5分钟", "中"]
  ].map(r => `| ${r.join(" | ")} |`).join("\n");
  const images = [
    [lesson.intro.image[0], "情景导入", "16:9", lesson.intro.image[1], "右侧主视觉"],
    ...lesson.lectures.map((l, i) => [l.image, `知识讲解${i + 1}`, "4:3或16:9", l.imagePrompt, "讲解页右侧配图"]),
    ["img_summary_map.png", "总结拓展", "16:9", `${lesson.title}核心概念、流程和迁移应用组成的彩色知识海报，马卡龙低饱和卡通风`, "总结页配图"]
  ].map(r => `| ${r.map(esc).join(" | ")} |`).join("\n");
  const pagePlan = lesson.lectures.map((l, i) => `| 知识讲解${i + 1} | 5页 | 发现回收、概念定义、深化辨析、流程梳理、互动测验 |`).join("\n");

  return `# 【PRD】全流程大课件-内容设计方案

## 一、课程基本信息

| 项目 | 内容 |
|---|---|
| 年级 | 小学五年级信息科技 |
| 单元 | ${lesson.unit} |
| 课题 | ${lesson.title} |
| 伴学角色 | ${lesson.companion} |
| 本课大概念 | ${lesson.bigIdea} |

### 知识结构图谱

\`\`\`text
${lesson.title}
${tree}
\`\`\`

## 二、学情分析

五年级学生已经具备顺序、分支和循环的初步经验，但面对本课的算法概念时，仍容易停留在“会算答案”或“会点活动”的层面。主课件需要把活动中的感性操作及时回收为清晰概念，帮助学生把观察、公式、流程和迁移连接起来。教学设计上应避免一次性灌入抽象术语，而是采用“先体验、再命名、后表达、能迁移”的路径，让学生在具体任务中理解算法思想。

## 三、三维教学目标

### 知识目标

1. 理解本课核心概念：${lesson.knowledgeTree.map(k => k[0]).join("、")}。
2. 能用自己的话说明核心算法思想的适用条件和基本步骤。
3. 能读懂活动中的关键表格、公式或流程图，并说出每个部分的意义。

### 操作实践

1. 依次完成四个活动页中的探索、验证和迁移任务。
2. 在主课件讲解页中完成核心概念判断题。
3. 能把活动经验转化为自然语言算法、公式或流程步骤。

### 情感价值

1. 形成遇到复杂问题先找规律、定范围、拆步骤的算法意识。
2. 体验计算机擅长重复、快速、稳定执行的特点。
3. 培养愿意调试、验证、迁移的探究习惯。

## 四、教学重难点

| 类型 | 内容 | 教学处理 |
|---|---|---|
| 重点 | ${lesson.knowledgeTree[1][0]}与${lesson.knowledgeTree[2][0]} | 每个活动后设置5页讲解，逐步从体验抽象为概念。 |
| 难点1 | 学生容易只记结果，不理解过程来源 | 用“从活动发现出发”页回收操作证据。 |
| 难点2 | 容易混淆公式、条件、循环边界或变量更新 | 用定义页、辨析页和小测页拆开讲。 |
| 难点3 | 迁移到新问题时不会重新找条件 | 活动四后设置专门的迁移方法讲解。 |

## 五、教学主线

本课以“${lesson.companion}”为学习线索，先通过情景导入激发问题，再进入四个活动进行体验；每个活动后由主课件回收概念、讲清定义、辨析易错点并完成小测，最后用总结拓展把知识脉络和课后任务串联起来。

## 六、10环节教学框架总览

| 环节 | 名称 | 内容来源 | 建议时长 | 密度 |
|---|---|---|---:|---|
${overview}

## 七、四个活动与知识点映射

| 活动 | 活动名称 | HTML文件 | 承载知识点 | 主题色 |
|---|---|---|---|---|
${activityRows}

## 八、主课件分页方案

| 原生环节 | 页数 | 内容规划 |
|---|---:|---|
| 情景导入 | 3页 | 情境开场、关键词点亮、本课路线 |
${pagePlan}
| 总结拓展 | 3页 | 第1页核心概括；第2页知识脉络图；第3页课后作业 |

## 九、图片占位清单

| 文件名 | 所属环节 | 尺寸建议 | AI生图提示词 | 页面布局 |
|---|---|---|---|---|
${images}

## 十、验收自检

- [x] 当前范围为第6单元第21、22、23课中的本课专属交付。
- [x] 同时输出本PRD与主课件 index.html。
- [x] 四个活动文件仅作为 iframe 嵌入，不修改活动子页面。
- [x] 主课件包含10环节框架，讲解模块均不少于4页。
- [x] 总结拓展严格为核心概括、知识脉络图、课后作业三页。
- [x] 页面资源为本地相对路径，无外网依赖。
`;
}

function pageHtml(page, lecture, isFirst) {
  const active = isFirst ? " active" : "";
  const [type, a, b, c, d, e] = page;
  if (type === "explain") {
    return `<article class="stage-page${active}">
  <div class="explain-layout">
    <div class="explain-top">
      <span class="eyebrow">${lecture.eyebrow}</span>
      <h2>${lecture.h2}</h2>
      <div class="conclusion">${lecture.conclusion}</div>
    </div>
    <div class="explain-body">
      <div><div class="card accent-green"><h3>从你的发现出发</h3><p>${a}</p></div></div>
      <div class="explain-media"><div class="img-placeholder" data-src="assets/${lecture.image}"><div class="icon">🧭</div><b>${lecture.image}</b><code>${lecture.imagePrompt}</code></div></div>
    </div>
  </div>
</article>`;
  }
  if (type === "def") {
    const examples = c.map(([t, p]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join("");
    return `<article class="stage-page${active} page-center">
  <span class="eyebrow">${lecture.eyebrow}</span>
  <h2>${lecture.h2}</h2>
  <div class="def-stack">
    <div class="def-banner"><span class="icon">📌</span><span>${esc(a)}</span></div>
    <div class="def-meaning">${esc(b)}</div>
    <div class="def-examples">${examples}</div>
  </div>
</article>`;
  }
  if (type === "compare") {
    return `<article class="stage-page${active} page-center">
  <span class="eyebrow">易错辨析</span>
  <h2>${a}</h2>
  <div class="compare">
    <div class="card good"><h3>正确理解</h3><p>${b}</p></div>
    <div class="card bad"><h3>常见误区</h3><p>${c}</p></div>
  </div>
  <p class="teacher-note" style="margin-top:20px">${d}</p>
</article>`;
  }
  if (type === "flow") {
    const steps = b.map((step, i) => `${i ? '<span class="arrow">→</span>' : ""}<span class="chain-step">${esc(step)}</span>`).join("");
    return `<article class="stage-page${active} page-center">
  <span class="eyebrow">讲解深化</span>
  <h2>${a}</h2>
  <div class="flowline" style="justify-content:center">${steps}</div>
  <p class="teacher-note" style="margin-top:24px">${c}</p>
</article>`;
  }
  if (type === "quiz") {
    const choices = c.map(([v, label]) => `<button class="choice" data-v="${v}" type="button">${esc(label)}</button>`).join("");
    return `<article class="stage-page${active} page-center">
  <span class="eyebrow">互动测验</span>
  <h2>${a}</h2>
  <div class="quiz" data-answer="${b}">${choices}</div>
  <p class="teacher-note" style="margin-top:22px">${d}</p>
</article>`;
  }
  return "";
}

function renderLecture(lecture, idx) {
  return `<section class="stage ${lecture.theme}" data-title="讲解${idx + 1}" data-icon="📖" data-kind="native">
  <div class="rich-layout">
${lecture.pages.map((p, i) => pageHtml(p, lecture, i === 0)).join("\n")}
  </div>
</section>`;
}

function renderActivity(activity, idx) {
  const icons = ["🔍", "🧪", "🧩", "🏆"];
  return `<section class="stage" data-title="活动${idx + 1}" data-icon="${icons[idx]}" data-kind="activity">
  <div class="activity-shell">
    <div class="activity-brief">
      <div>
        <h2>${activity.title}</h2>
        <p>${activity.task}</p>
      </div>
      <div class="brief-card"><b>活动中要抓</b>${activity.focus}</div>
      <div class="activity-actions">
        <button onclick="markActivityDone(${idx * 2 + 1})">标记活动完成</button>
        <button onclick="askIframe()">收集活动进度</button>
      </div>
    </div>
    <iframe data-src="./${activity.file}" title="${activity.title}"></iframe>
  </div>
</section>`;
}

function renderIntro(lesson) {
  const cards = lesson.intro.keywords.map(([icon, q, k], i) => `<div class="intro-card" data-keyword="${k}">
  <div class="intro-img-placeholder">${icon}</div>
  <button class="speech-bubble" onclick="revealIntroKeyword(this)">${q}</button>
  <span class="keyword-pill keyword-${String.fromCharCode(97 + i)}">${k}</span>
</div>`).join("");
  const route = lesson.intro.route.map(([t, p, cls]) => `<div class="card ${cls}"><h3>${t}</h3><p>${p}</p></div>`).join("");
  return `<section class="stage theme-amber" data-title="导入" data-icon="🎬" data-kind="native">
  <div class="rich-layout">
    <article class="stage-page active">
      <div class="intro-slide">
        <div class="intro-letter">
          <div class="letter-badge">${lesson.intro.badge}</div>
          <h2>${lesson.intro.title}</h2>
          <p>${lesson.intro.text1}</p>
          <p><b class="hl-amber">${lesson.intro.text2}</b></p>
        </div>
        <div class="img-placeholder" data-src="assets/${lesson.intro.image[0]}" style="min-height:100%">
          <div class="icon">🎬</div><b>${lesson.intro.image[0]}</b><code>${lesson.intro.image[1]}</code>
        </div>
      </div>
    </article>
    <article class="stage-page">
      <div class="intro-slide">
        <div class="intro-letter">
          <div class="letter-badge">点击四个关键词</div>
          <h2>先点亮问题，再进入活动</h2>
          <p>每个关键词都是后面一个知识点的入口。点亮后想一想：它和今天的算法思想有什么关系？</p>
          <p class="teacher-note"><b>课堂提示：</b>不是背词语，而是用词语组织思考。</p>
        </div>
        <div class="intro-cases">${cards}</div>
      </div>
    </article>
    <article class="stage-page page-center">
      <span class="eyebrow">本课路线</span>
      <h2>从活动体验，到知识讲解，再到迁移应用</h2>
      <div class="four-col">${route}</div>
      <div class="flowline" style="margin-top:24px;justify-content:center">
        <span class="pill pill-amber">先体验</span><span class="arrow">→</span>
        <span class="pill pill-green">再讲清</span><span class="arrow">→</span>
        <span class="pill pill-indigo">会表达</span><span class="arrow">→</span>
        <span class="pill pill-teal">能迁移</span>
      </div>
    </article>
  </div>
</section>`;
}

function renderSummary(lesson) {
  const bullets = lesson.summary.bullets.map(b => `<li><b class="hl-indigo">${esc(b.split("，")[0])}</b>${esc(b.includes("，") ? "，" + b.split("，").slice(1).join("，") : "")}</li>`).join("");
  const branches = lesson.summary.map.map(([t, p], i) => `<div class="k-branch ${["amber", "green", "indigo", "teal", "red"][i]}"><b>${esc(t)}</b><p>${esc(p)}</p></div>`).join("");
  const homework = lesson.summary.homework.map(([t, p], i) => `<div class="hw-item"><div class="hw-level l${i + 1}">${"⭐".repeat(i + 1)}<br>${esc(t)}</div><div class="hw-content"><p><strong>${esc(t)}：</strong>${esc(p)}</p></div></div>`).join("");
  return `<section class="stage theme-indigo" data-title="总结" data-icon="📚" data-kind="native">
  <div class="rich-layout">
    <article class="stage-page active page-center">
      <span class="eyebrow">核心概括</span>
      <h2 style="text-align:center">${lesson.summary.title}</h2>
      <div class="two-col" style="align-items:center">
        <div><div class="def-stack"><div class="def-banner"><span class="icon">🎯</span><span>本课核心</span></div><div class="def-meaning">${lesson.bigIdea}</div></div><ul style="font-weight:900">${bullets}</ul></div>
        <div class="img-placeholder" data-src="assets/img_summary_map.png" style="min-height:330px"><div class="icon">🗺️</div><b>img_summary_map.png</b><code>${lesson.title}核心概念、流程和迁移应用组成的彩色知识海报</code></div>
      </div>
    </article>
    <article class="stage-page page-center">
      <span class="eyebrow">知识脉络图</span>
      <h2 style="text-align:center">把整节课连成一张算法路线图</h2>
      <div class="k-map"><div class="k-root">🎯 ${lesson.title}核心脉络</div><div class="k-branches">${branches}</div><div class="k-root" style="background:linear-gradient(135deg,#14b8a6,#6366f1)">✨ 能说清过程，才是真正理解算法</div></div>
    </article>
    <article class="stage-page page-center">
      <div style="max-width:900px;margin:0 auto;width:100%">
        <span class="eyebrow">课后作业</span>
        <h2 style="text-align:center">由简到难三项挑战</h2>
        <div class="hw-list">${homework}</div>
        <button class="tool-btn" style="height:60px;background:linear-gradient(135deg,#ef5d5d,#dc2626);color:#fff;border:0;margin-top:32px;width:100%;font-size:22px;border-radius:18px;box-shadow:0 12px 24px rgba(239,93,93,.3)" onclick="celebrate()">✨ 完成本课通关 ✨</button>
      </div>
    </article>
  </div>
</section>`;
}

function css() {
  return `<style>
*{box-sizing:border-box}html,body{margin:0;height:100%;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;color:#162033;background:#f5f7fb}body{overflow:hidden}button{font-family:inherit}.app{height:100vh;display:flex;flex-direction:column;background:linear-gradient(135deg,#fff8ef 0%,#eefcf8 35%,#edf4ff 70%,#fffaf2 100%);position:relative}.topbar{position:relative;height:92px;display:grid;grid-template-columns:310px 1fr auto;gap:18px;align-items:center;padding:12px 18px;background:rgba(255,255,255,.94);box-shadow:0 12px 30px rgba(15,23,42,.07);z-index:20}.topbar::after{content:"";position:absolute;bottom:-3px;left:0;right:0;height:3px;background:linear-gradient(90deg,#ef5d5d,#f59e0b,#14b8a6,#6366f1,#ef5d5d);background-size:200% 100%;animation:gradientMove 4s linear infinite;z-index:21}@keyframes gradientMove{0%{background-position:0 0}100%{background-position:200% 0}}.brand h1{margin:0;font-size:20px;line-height:1.2;color:#102033}.brand p{margin:6px 0 0;font-size:12px;color:#64748b}.progress{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;align-items:center}.node{min-height:58px;border:0;border-radius:14px;background:#eef4f8;color:#475569;padding:7px 5px;cursor:pointer;box-shadow:inset 0 0 0 1px #d7e2ec;transition:all .3s cubic-bezier(.25,.8,.25,1)}.node:hover{transform:translateY(-2px);background:#e2eff8;box-shadow:0 8px 16px rgba(15,23,42,.05)}.node b{display:block;font-size:17px;line-height:1}.node span{display:block;margin-top:5px;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.node.active{background:#ef5d5d;color:#fff;box-shadow:0 12px 22px rgba(239,93,93,.24)}.node.done{background:#1fae74;color:#fff;box-shadow:0 12px 22px rgba(31,174,116,.2)}.tools{display:flex;gap:10px;justify-content:flex-end;align-items:center;white-space:nowrap}.tool-btn{height:42px;border:1px solid #dbe5ef;background:#fff;color:#334155;border-radius:13px;padding:0 18px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .25s}.tool-btn:hover{border-color:#ef5d5d;color:#ef5d5d;transform:translateY(-2px);box-shadow:0 6px 12px rgba(239,93,93,.15)}.mode-btn{min-width:120px}.stage-viewport{position:relative;flex:1;min-height:0;padding:18px 72px 62px;overflow:hidden;z-index:10}.stage{display:none;height:100%}.stage.active{display:block}.rich-layout{position:relative;height:100%;overflow:hidden;background:rgba(255,255,255,.92);border:1px solid rgba(148,163,184,.28);border-radius:26px;box-shadow:0 28px 76px rgba(15,23,42,.13)}.rich-layout::before{content:"✨";position:absolute;top:20px;left:24px;font-size:24px;opacity:.6;animation:floatObj 3s ease-in-out infinite alternate;z-index:1}.rich-layout::after{content:"💡";position:absolute;bottom:30px;right:30px;font-size:30px;opacity:.4;animation:floatObj 4s ease-in-out infinite alternate-reverse;z-index:1}@keyframes floatObj{from{transform:translateY(0)}to{transform:translateY(-15px)}}.stage-page{display:none;height:100%;padding:30px 34px;overflow:hidden;position:relative;z-index:2}.stage-page.active{display:block}.stage-page.active>*{animation:springUp .65s cubic-bezier(.175,.885,.32,1.275) both}@keyframes springUp{0%{opacity:0;transform:translateY(30px) scale(.95)}100%{opacity:1;transform:translateY(0) scale(1)}}.scroll-mode .stage-viewport{overflow:auto;padding-bottom:28px}.scroll-mode .stage{height:auto;display:block;margin-bottom:30px}.scroll-mode .rich-layout{height:auto;overflow:visible}.scroll-mode .stage-page{display:block;min-height:70vh;height:auto;overflow:visible;border-bottom:1px solid #e5edf5}.scroll-mode .pager{display:none}.page-center{display:flex;flex-direction:column;justify-content:center;min-height:100%}.eyebrow{display:inline-flex;align-items:center;gap:8px;border-radius:999px;background:#fff0f0;color:#b42323;padding:7px 12px;font-size:13px;font-weight:900;width:max-content}h2{font-size:38px;line-height:1.2;margin:16px 0 30px;color:#101827;font-weight:900;letter-spacing:0}h3{font-size:23px;margin:0 0 10px;color:#142033}p,ul,li{font-size:max(16px,1.01vw);line-height:1.7;color:#334155}.two-col{display:grid;grid-template-columns:1.04fr .96fr;gap:24px;align-items:stretch}.three-col{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.four-col{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:20px;box-shadow:0 12px 30px rgba(15,23,42,.06);transition:all .3s cubic-bezier(.175,.885,.32,1.275)}.card:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 20px 40px rgba(15,23,42,.1)}.accent-red{border-left:5px solid #ef5d5d}.accent-teal{border-left:5px solid #14b8a6}.accent-amber{border-left:5px solid #f59e0b}.accent-indigo{border-left:5px solid #6366f1}.accent-green{border-left:5px solid #22c55e}.hl-red{color:#ef5d5d;font-weight:bold;padding:0 4px}.hl-teal{color:#14b8a6;font-weight:bold;padding:0 4px}.hl-amber{color:#f59e0b;font-weight:bold;padding:0 4px}.hl-indigo{color:#6366f1;font-weight:bold;padding:0 4px}.hl-green{color:#16a34a;font-weight:bold;padding:0 4px}.theme-red h2{color:#ef5d5d}.theme-teal h2{color:#14b8a6}.theme-amber h2{color:#d97706}.theme-indigo h2{color:#6366f1}.theme-green h2{color:#16a34a}.teacher-note{background:#f8fafc;border:1px solid #dbe5ef;border-radius:18px;padding:18px}.img-placeholder{width:100%;min-height:270px;border-radius:22px;background:linear-gradient(135deg,#f8fbff,#e8f5ff);border:2px dashed #93c5fd;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:22px;color:#1e3a8a;transition:transform .3s}.img-placeholder:hover{transform:scale(1.02);box-shadow:0 15px 35px rgba(59,130,246,.15)}.img-placeholder .icon{font-size:60px;animation:floatObj 3s ease-in-out infinite alternate}.img-placeholder code{display:block;margin-top:10px;white-space:normal;color:#475569}.intro-slide{height:100%;display:grid;grid-template-columns:330px 1fr;gap:22px;align-items:stretch;background:#edf3f8;border-radius:24px;padding:18px;overflow:hidden}.intro-letter{background:#fff;border:1px solid #cfe0f3;border-radius:16px;padding:22px;box-shadow:0 8px 18px rgba(15,23,42,.06)}.intro-letter h2{font-size:28px;margin:0 0 30px;color:#0f3fae}.letter-badge{background:#eef5ff;border-radius:12px;padding:14px 16px;color:#0f3fae;font-weight:900;margin-bottom:18px}.intro-cases{display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,1fr);gap:16px;height:100%;min-height:0}.intro-card{background:#fff;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 8px 18px rgba(15,23,42,.06);border:1px solid #e5eef8;height:100%;position:relative;overflow:hidden;transition:all .3s}.intro-card:hover{transform:translateY(-4px);box-shadow:0 15px 25px rgba(15,23,42,.1)}.intro-img-placeholder{width:100%;flex:1;min-height:0;border-radius:12px;background:linear-gradient(135deg,#fff7ed,#e0f2fe);border:1px dashed #bfdbfe;display:flex;align-items:center;justify-content:center;font-size:44px}.speech-bubble{position:relative;border:0;background:#eef6ff;color:#0f4bd4;border-radius:12px;padding:12px 14px;min-height:44px;font-size:14px;font-weight:900;line-height:1.3;cursor:pointer;transition:.22s;text-align:left}.speech-bubble:hover{transform:translateY(-2px);background:#e2efff;box-shadow:0 8px 16px rgba(37,99,235,.14)}.keyword-pill{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(.5);border-radius:999px;padding:12px 28px;color:#fff;font-size:22px;font-weight:900;box-shadow:0 15px 35px rgba(15,23,42,.3);opacity:0;pointer-events:none;transition:all .4s cubic-bezier(.34,1.56,.64,1)}.intro-card.revealed .keyword-pill{opacity:1;transform:translate(-50%,-50%) scale(1)}.intro-card.revealed .intro-img-placeholder,.intro-card.revealed .speech-bubble{filter:blur(3px) opacity(.6)}.keyword-a{background:linear-gradient(135deg,#f97316,#ea580c)}.keyword-b{background:linear-gradient(135deg,#14b8a6,#0d9488)}.keyword-c{background:linear-gradient(135deg,#6366f1,#4f46e5)}.keyword-d{background:linear-gradient(135deg,#22c55e,#16a34a)}.explain-layout{display:flex;flex-direction:column;height:100%;gap:30px}.explain-top{text-align:center}.explain-top h2{margin-bottom:16px}.explain-top .conclusion{display:inline-block;padding:14px 28px;background:linear-gradient(135deg,#f0f4ff,#e0e7ff);border-radius:999px;font-weight:900;color:#3730a3;font-size:20px;margin:0 0 30px;border:2px solid #c7d2fe;box-shadow:0 10px 25px rgba(99,102,241,.15)}.theme-teal .explain-top .conclusion{background:linear-gradient(135deg,#f0fdfa,#ccfbf1);color:#0f766e;border-color:#99f6e4}.theme-amber .explain-top .conclusion{background:linear-gradient(135deg,#fffbeb,#fef3c7);color:#b45309;border-color:#fde68a}.theme-green .explain-top .conclusion{background:linear-gradient(135deg,#f0fdf4,#dcfce7);color:#15803d;border-color:#bbf7d0}.explain-body{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;flex:1}.explain-media{display:flex;align-items:center;justify-content:center;height:100%}.flowline{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 0}.chain-step{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px 18px;font-weight:900;color:#102033;box-shadow:0 6px 12px rgba(15,23,42,.04);transition:transform .2s}.chain-step:hover{transform:translateY(-3px);border-color:#93c5fd}.arrow{font-weight:900;color:#ef5d5d;font-size:20px}.pill{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:8px 12px;font-size:14px;font-weight:900}.pill-red{background:#fee2e2;color:#b91c1c}.pill-teal{background:#ccfbf1;color:#0f766e}.pill-blue{background:#dbeafe;color:#1d4ed8}.pill-amber{background:#ffedd5;color:#c2410c}.pill-green{background:#dcfce7;color:#15803d}.pill-indigo{background:#e0e7ff;color:#4338ca}.compare{display:grid;grid-template-columns:1fr 1fr;gap:20px}.bad{border-left:5px solid #ef4444}.good{border-left:5px solid #22c55e}.quiz{display:grid;gap:12px;margin-top:14px}.choice{border:2px solid #dbe5ef;background:#fff;border-radius:15px;padding:14px 18px;text-align:left;font-size:16px;line-height:1.45;cursor:pointer;color:#334155;transition:all .3s cubic-bezier(.25,.8,.25,1);font-weight:bold}.choice:hover{border-color:#ef5d5d;transform:translateX(8px);box-shadow:0 8px 20px rgba(239,93,93,.15)}.choice.correct{background:#ecfdf5;border-color:#22c55e;color:#14532d;transform:scale(1.02)}.choice.wrong{background:#fef2f2;border-color:#ef4444;color:#991b1b;animation:shake .4s}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}.def-stack{display:flex;flex-direction:column;gap:18px}.def-banner{display:flex;align-items:center;gap:14px;padding:18px 22px;border-radius:20px;color:#fff;font-size:30px;font-weight:900;box-shadow:0 14px 28px rgba(15,23,42,.12);background:linear-gradient(135deg,#22c55e,#16a34a)}.theme-indigo .def-banner{background:linear-gradient(135deg,#6366f1,#8b5cf6)}.theme-teal .def-banner{background:linear-gradient(135deg,#14b8a6,#0ea5e9)}.theme-amber .def-banner{background:linear-gradient(135deg,#f59e0b,#f97316)}.def-meaning{background:#fff;border-left:6px solid #22c55e;border-radius:18px;padding:18px 22px;border-top:1px solid #dcfce7;border-right:1px solid #dcfce7;border-bottom:1px solid #dcfce7;box-shadow:0 10px 24px rgba(34,197,94,.08);font-size:18px;line-height:1.65}.def-examples{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.def-examples .card{min-height:135px}.activity-shell{height:100%;background:#fff;border:1px solid #dbe5ef;border-radius:26px;overflow:hidden;box-shadow:0 28px 76px rgba(15,23,42,.13);display:flex;flex-direction:column}.activity-brief{min-height:116px;padding:14px 18px;background:#102033;color:#fff;display:grid;grid-template-columns:1.1fr 1fr 168px;gap:16px;align-items:center}.activity-brief h2{font-size:22px;margin:0 0 8px;color:#fff}.activity-brief p{font-size:14px;line-height:1.5;color:#dbeafe;margin:0}.brief-card{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:12px;color:#fff}.brief-card b{display:block;margin-bottom:4px}.activity-actions{display:flex;flex-direction:column;gap:8px}.activity-actions button{border:0;border-radius:12px;background:#fff;color:#102033;padding:10px 12px;font-weight:900;cursor:pointer;white-space:nowrap;transition:.2s}.activity-actions button:hover{background:#ef5d5d;color:#fff}iframe{border:0;width:100%;flex:1;background:#fff}.side-nav{position:fixed;top:50%;transform:translateY(-50%);width:46px;height:78px;border:0;border-radius:17px;background:#102033;color:#fff;font-size:28px;cursor:pointer;z-index:30;box-shadow:0 14px 30px rgba(15,23,42,.23);display:flex;align-items:center;justify-content:center;transition:.2s}.side-nav:hover{background:#ef5d5d;transform:translateY(-50%) scale(1.1)}.side-nav.left{left:14px}.side-nav.right{right:14px}.pager{position:fixed;left:50%;bottom:60px;transform:translateX(-50%);height:42px;background:rgba(255,255,255,.95);border:1px solid #dbe5ef;border-radius:999px;display:flex;align-items:center;gap:11px;padding:0 15px;z-index:60;box-shadow:0 10px 30px rgba(15,23,42,.12);pointer-events:auto}.page-btn{width:32px;height:32px;border:0;border-radius:999px;background:#f1f5f9;cursor:pointer;white-space:nowrap;font-weight:900}.dots{display:flex;gap:7px}.dot{width:12px;height:12px;border-radius:999px;background:#cbd5e1;cursor:pointer;transition:.3s;border:0;padding:0}.dot.seen{background:#22c55e}.dot.current{width:30px;background:#ef5d5d}.toast{position:fixed;top:104px;left:50%;transform:translateX(-50%);background:#111827;color:#fff;padding:12px 24px;border-radius:999px;z-index:70;display:none;box-shadow:0 14px 42px rgba(15,23,42,.28);font-weight:800;font-size:16px}.confetti{position:fixed;inset:0;pointer-events:none;z-index:80}.music-spectrum{position:fixed;bottom:0;left:0;right:0;height:35px;display:flex;gap:4px;padding:0 5%;align-items:flex-end;z-index:5;pointer-events:none;opacity:.25}.s-bar{flex:1;background:linear-gradient(to top,#a78bfa,#34d399);border-radius:4px 4px 0 0;min-height:4px;animation:spectrum 1.2s ease-in-out infinite alternate}.s-bar:nth-child(2n){animation-delay:.2s;animation-duration:.9s}.s-bar:nth-child(3n){animation-delay:.5s;animation-duration:1.1s;background:linear-gradient(to top,#60a5fa,#f472b6)}.s-bar:nth-child(5n){animation-delay:.8s;animation-duration:.7s}.s-bar:nth-child(7n){animation-delay:.1s;animation-duration:1.3s;background:linear-gradient(to top,#fbbf24,#fb7185)}@keyframes spectrum{0%{height:4px}100%{height:100%}}.k-map{display:flex;flex-direction:column;align-items:center;gap:18px;padding:28px;background:linear-gradient(to bottom,#f8fafc,#eff6ff);border-radius:24px;border:1px solid #dbeafe}.k-root{background:#1e293b;color:#fff;padding:16px 36px;border-radius:14px;font-size:22px;font-weight:900;box-shadow:0 10px 25px rgba(15,23,42,.15);position:relative;text-align:center}.k-branches{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;width:100%}.k-branch{background:#fff;border-top:6px solid;border-radius:16px;padding:18px 14px;box-shadow:0 10px 20px rgba(15,23,42,.06);text-align:center;transition:.3s}.k-branch b{display:block;font-size:19px;margin-bottom:8px}.k-branch p{font-size:15px;margin:0}.k-branch.red{border-color:#ef5d5d}.k-branch.teal{border-color:#14b8a6}.k-branch.amber{border-color:#f59e0b}.k-branch.indigo{border-color:#6366f1}.k-branch.green{border-color:#22c55e}.hw-list{display:grid;gap:18px}.hw-item{display:grid;grid-template-columns:110px 1fr;gap:18px;background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:16px;box-shadow:0 10px 20px rgba(15,23,42,.06)}.hw-level{border-radius:16px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;color:#fff;min-height:92px}.l1{background:#14b8a6}.l2{background:#f59e0b}.l3{background:#ef5d5d}.hw-content p{margin:0}@media (max-width:1100px){.topbar{grid-template-columns:1fr;height:auto}.progress{grid-template-columns:repeat(5,1fr)}.tools{justify-content:flex-start}.stage-viewport{padding:14px 54px 62px}.two-col,.explain-body,.intro-slide{grid-template-columns:1fr}.three-col,.compare,.def-examples,.k-branches,.four-col{grid-template-columns:1fr}.activity-brief{grid-template-columns:1fr}}
</style>`;
}

function script(lesson) {
  return `<script>
const stageMeta=[['🎬','导入'],['🔍','活动一'],['📖','讲解一'],['🧪','活动二'],['📖','讲解二'],['🧩','活动三'],['📖','讲解三'],['🏆','活动四'],['📖','讲解四'],['📚','总结']];
let stageIndex=0,pageIndex=0,mode='slide';const completed=new Set();
function buildProgress(){const box=document.getElementById('progress');box.innerHTML=stageMeta.map((m,i)=>\`<button class="node \${i===stageIndex?'active':''} \${completed.has(i)?'done':''}" onclick="goStage(\${i})"><b>\${m[0]}</b><span>\${m[1]}</span></button>\`).join('')}
function stages(){return Array.from(document.querySelectorAll('.stage'))}function currentStage(){return stages()[stageIndex]}function pages(){return Array.from(currentStage().querySelectorAll('.stage-page'))}
function render(){stages().forEach((s,i)=>{const show=i===stageIndex;s.classList.toggle('active',show);s.hidden=!show;s.style.display=show?'block':'none'});if(currentStage().dataset.kind==='activity')loadIframe();updatePages();updatePager();buildProgress();bindQuizzes();checkImages()}
function goStage(i){completed.add(stageIndex);stageIndex=Math.max(0,Math.min(stages().length-1,i));pageIndex=0;render();toast('进入：'+currentStage().dataset.title)}
function moveStage(delta){goStage(stageIndex+delta)}function sideMove(delta){if(mode==='scroll'){document.getElementById('viewport').scrollBy({top:delta*440,behavior:'smooth'});return}const ps=pages();if(ps.length){const next=pageIndex+delta;if(next>=0&&next<ps.length){setPage(next);return}}moveStage(delta)}
function setPage(i){const ps=pages();if(!ps.length)return;pageIndex=Math.max(0,Math.min(ps.length-1,i));updatePages();updatePager()}
function updatePages(){const ps=pages();if(!ps.length)return;if(pageIndex>=ps.length)pageIndex=ps.length-1;if(pageIndex<0)pageIndex=0;ps.forEach((p,i)=>{const show=mode==='scroll'||i===pageIndex;p.classList.toggle('active',show);p.hidden=!show;p.style.display=show?'block':'none';p.setAttribute('aria-hidden',show?'false':'true')})}
function updatePager(){const pager=document.getElementById('pager');const ps=pages();if(mode==='scroll'||!ps.length){pager.style.display='none';return}pager.style.display='flex';pager.innerHTML=\`<button class="page-btn" type="button" onclick="sideMove(-1)">‹</button><span>\${pageIndex+1}/\${ps.length}</span><div class="dots">\${ps.map((_,i)=>\`<button class="dot \${i<pageIndex?'seen':''} \${i===pageIndex?'current':''}" type="button" onclick="setPage(\${i})" aria-label="第\${i+1}页"></button>\`).join('')}</div><button class="page-btn" type="button" onclick="sideMove(1)">›</button>\`}
function toggleMode(){mode=mode==='slide'?'scroll':'slide';document.getElementById('app').classList.toggle('scroll-mode',mode==='scroll');document.getElementById('modeBtn').textContent=mode==='slide'?'📖 幻灯片':'📜 长滚动';updatePages();updatePager();toast(mode==='slide'?'已切换到幻灯片模式':'已切换到长滚动模式')}
function loadIframe(){const iframe=currentStage().querySelector('iframe');if(iframe&&!iframe.src)iframe.src=iframe.dataset.src}
function askIframe(){const iframe=currentStage().querySelector('iframe');if(iframe&&iframe.contentWindow){iframe.contentWindow.postMessage({type:'REQUEST_SUBMISSION'},'*');toast('已向活动页请求进度')}}
function markActivityDone(index){completed.add(index);buildProgress();toast('活动证据已记录，返回主线继续提炼')}
function revealIntroKeyword(btn){const card=btn.closest('.intro-card');if(!card)return;card.classList.add('revealed');toast('点亮关键词：'+card.dataset.keyword)}
function bindQuizzes(){document.querySelectorAll('.quiz').forEach(q=>{q.querySelectorAll('.choice').forEach(btn=>{if(btn.dataset.bound)return;btn.dataset.bound='1';btn.addEventListener('click',()=>{const ok=btn.dataset.v===q.dataset.answer;btn.classList.add(ok?'correct':'wrong');toast(ok?'判断正确：抓住了这一页的核心要点':'再想想：顺着关键词重新判断一次')})})})}
function checkImages(){document.querySelectorAll('.img-placeholder').forEach(box=>{if(box.dataset.checked)return;box.dataset.checked='1';const src=box.dataset.src;if(!src)return;fetch(src,{method:'HEAD'}).then(r=>{if(r.ok){box.innerHTML=\`<img src="\${src}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:18px">\`}}).catch(()=>{})})}
window.addEventListener('message',event=>{if(event.data&&['SUBMIT_ACTIVITY_DATA','ACTIVITY_COMPLETE'].includes(event.data.type)){completed.add(stageIndex);buildProgress();toast('收到活动完成信息，进度已更新')}});
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.style.display='block';clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.style.display='none',1900)}
function celebrate(){completed.add(stageIndex);buildProgress();toast(${JSON.stringify(lesson.summary.celebrate)});const c=document.getElementById('confetti');const ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const colors=['#ef5d5d','#14b8a6','#f59e0b','#6366f1','#22c55e'];const pieces=Array.from({length:180},()=>({x:Math.random()*c.width,y:-40-Math.random()*200,vx:-3+Math.random()*6,vy:2+Math.random()*6,s:6+Math.random()*8,r:Math.random()*6.28,color:colors[Math.floor(Math.random()*colors.length)]}));let frame=0;function draw(){ctx.clearRect(0,0,c.width,c.height);pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.r+=.08;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.color;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s);ctx.restore()});if(frame++<220)requestAnimationFrame(draw);else ctx.clearRect(0,0,c.width,c.height)}draw()}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')sideMove(1);if(e.key==='ArrowLeft')sideMove(-1)});render();
</script>`;
}

function htmlFor(lesson) {
  const sections = [renderIntro(lesson)];
  lesson.lectures.forEach((l, i) => {
    sections.push(renderActivity(lesson.activities[i], i));
    sections.push(renderLecture(l, i));
  });
  sections.push(renderSummary(lesson));
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${lesson.title} - 全流程互动大课件</title>
${css()}
</head>
<body>
<div class="app" id="app">
  <header class="topbar">
    <div class="brand"><h1>${lesson.title}</h1><p>${lesson.unit} · 全流程互动大课件</p></div>
    <nav class="progress" id="progress" aria-label="课件环节导航"></nav>
    <div class="tools"><button class="tool-btn" onclick="moveStage(-1)">← 环节</button><button class="tool-btn mode-btn" id="modeBtn" onclick="toggleMode()">📖 幻灯片</button><button class="tool-btn" onclick="moveStage(1)">环节 →</button></div>
  </header>
  <button class="side-nav left" onclick="sideMove(-1)">‹</button>
  <main class="stage-viewport" id="viewport">
${sections.join("\n")}
  </main>
  <button class="side-nav right" onclick="sideMove(1)">›</button>
  <div class="music-spectrum">${"<div class=\"s-bar\"></div>".repeat(25)}</div>
  <div class="pager" id="pager"></div><div class="toast" id="toast"></div><canvas class="confetti" id="confetti"></canvas>
</div>
${script(lesson)}
</body>
</html>`;
}

for (const lesson of lessons) {
  const folder = path.join(root, ...lesson.folder);
  fs.writeFileSync(path.join(folder, "【PRD】全流程大课件-内容设计方案.md"), prdFor(lesson), "utf8");
  fs.writeFileSync(path.join(folder, "index.html"), htmlFor(lesson), "utf8");
}

console.log(`Generated ${lessons.length} unit 6 lessons.`);
