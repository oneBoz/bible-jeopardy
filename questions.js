/* =====================================================================
   BIBLE JEOPARDY — QUESTIONS FILE  /  圣经大挑战 — 题目文件
   ---------------------------------------------------------------------
   Edit the text between the quotes "like this", save, then refresh
   the game page. 修改引号里的文字，保存，然后刷新游戏页面。

   Rules for editing / 编辑规则:
   - Keep every quote "  " and comma , in place.
     If text needs a double quote inside it, use “ ” or 「」 instead.
   - Each category is one column on the board. You can have 3 to 6.
   - Questions go from easiest (top, 100 points) to hardest.
     Points are added automatically: 100, 200, 300 ...
   - All categories should have the same number of questions.
   - If the page says "questions.js has a mistake", check for a
     missing quote or comma near the line you just changed.

   Multiple choice / 选择题:
   - Any question can be multiple choice. Instead of a_en / a_zh, give
     it "choices" (2 to 6, each ["English", "中文"]) and "correct"
     with the letter of the right one: "A", "B", "C" ...
     选择题：用 choices 列出选项（每个是 ["英文", "中文"]），
     correct 写正确答案的字母，例如 "B"。
   - To turn it back into a normal question, delete choices and
     correct and put a_en / a_zh back.

   Bible reference / 经文出处 (optional 可选):
   - ref_en / ref_zh show under the answer, e.g.
     ref_en: "Luke 2:7", ref_zh: "路加福音 2:7"
     Leave them out if there is no verse. 没有经文可以不写。

   Pictures / 图片 (optional 可选):
   - Put picture files in the "images" folder next to this file.
     把图片放进旁边的 images 文件夹。
   - image        = shown with the question  题目旁显示的图片
     answer_image = shown when you reveal the answer  显示答案时的图片
   - Write the file name with the folder, e.g.
       image: "images/manger.jpg", answer_image: "images/raven.png",
   - Leave "" empty for no picture. 不需要图片就留空 ""。
   - Use .jpg, .png, .gif, .webp or .svg. Spelling and capital letters must
     match the file name exactly. 文件名（包括大小写）必须完全一致。

   Trick question label / 陷阱题标签 (optional 可选):
   - Add  trick: true,  to show "Trick question! 小心陷阱！" on the
     question screen. Delete it to hide the label.
   ===================================================================== */

window.GAME = {

  title: { en: "Bible Trivia", zh: "圣经 trivia" },

  pointsPerRow: 100,          // row 1 = 100, row 2 = 200, ...
  questionSeconds: 10,        // timer for normal questions
  finalSeconds: 30,           // timer for the final question

  // The hidden double-points question: category number and question number (counting from 1)
  // 双倍题：第几个类别的第几题（从1开始数）
  dailyDouble: { category: 1, question: 4 },

  categories: [

    {
      en: "Christmas Story", zh: "圣诞故事",
      questions: [
        { q_en: "In what town was Jesus born?",
          q_zh: "耶稣在哪个城出生？",
          image: "images/bethlehem.svg", answer_image: "",
          a_en: "Bethlehem", a_zh: "伯利恒",
          ref_en: "Luke 2:4–7", ref_zh: "路加福音 2:4–7" },
        { q_en: "There was no room at the inn. Where was baby Jesus laid?",
          q_zh: "客店里没有地方，婴孩耶稣被放在哪里？",
          image: "", answer_image: "images/manger.svg",
          a_en: "A manger", a_zh: "马槽里",
          ref_en: "Luke 2:7", ref_zh: "路加福音 2:7" },
        { q_en: "How many wise men visited Jesus?",
          q_zh: "有几位博士来拜耶稣？",
          image: "", answer_image: "images/three-gifts.svg",
          correct: "C",
          a_en: "Not mentioned", a_zh: "圣经没有提到",
          choices: [
            ["3", "3"],
            ["2", "2"],
            ["Not sure", "不知道"],
            ["10", "10"],
          ],
          ref_en: "Matthew 2:1–11 (it only says there were 3 gifts)", ref_zh: "马太福音 2:1–11（只说有三样礼物）" },
        { q_en: "What angel visited Mary?",
          q_zh: "哪位天使去见马利亚？",
          image: "images/angel.svg", answer_image: "",
          choices: [
            ["Michael", "米迦勒"],
            ["Gabriel", "加百列"],
            ["Elijah", "以利亚"],
            ["Samuel", "撒母耳"],
          ],
          correct: "B",
          ref_en: "Luke 1:26–27", ref_zh: "路加福音 1:26–27" },
        { q_en: "On what date was Jesus born?",
          q_zh: "耶稣是哪一天出生的？",
          image: "images/calendar.svg", answer_image: "",
          choices: [
            ["December 25", "12月25日"],
            ["January 1", "1月1日"],
            ["I don't know", "我不知道"],
            ["December 24", "12月24日"],
          ],
          correct: "C",
          ref_en: "Luke 2:1–7 (no date given — Dec 25 is the day we celebrate)", ref_zh: "路加福音 2:1–7（没有记载日期，12月25日是我们庆祝的日子）" },
      ],
    },

    {
      en: "Old Testament Heroes", zh: "旧约英雄",
      questions: [
        { q_en: "Who built a big boat for the animals?",
          q_zh: "谁造了一只大船装动物？",
          image: "images/ark.svg", answer_image: "",
          a_en: "Noah", a_zh: "挪亚",
          ref_en: "Genesis 6:13–22", ref_zh: "创世记 6:13–22" },
        { q_en: "How many lions did Daniel fight in the lions' den?",
          q_zh: "但以理在狮子坑里和几只狮子打斗？",
          image: "", answer_image: "images/lions-calm.svg",
          a_en: "None — God shut the lions' mouths!", a_zh: "一只也没有，神封住了狮子的口！",
          ref_en: "Daniel 6:22", ref_zh: "但以理书 6:22" },
        { q_en: "Who beat Goliath with a sling and a stone?",
          q_zh: "谁用机弦和石子打败了歌利亚？",
          image: "images/david-goliath.svg", answer_image: "",
          a_en: "David", a_zh: "大卫",
          ref_en: "1 Samuel 17:49–50", ref_zh: "撒母耳记上 17:49–50" },
        { q_en: "Who parted the Red Sea?",
          q_zh: "是谁把红海分开的？",
          image: "images/red-sea.svg", answer_image: "",
          a_en: "God! Moses stretched out his hand, and the Lord drove the sea back",
          a_zh: "是神！摩西向海伸杖，耶和华使海水分开",
          ref_en: "Exodus 14:21", ref_zh: "出埃及记 14:21" },
        { q_en: "How many times in total did Israel march around Jericho?",
          q_zh: "以色列人一共绕耶利哥城走了几圈？",
          image: "images/jericho.svg", answer_image: "",
          choices: [
            ["7", "7圈"],
            ["1", "1圈"],
            ["13", "13圈"],
            ["12", "12圈"],
          ],
          correct: "C",
          ref_en: "Joshua 6:3–4, 15 (once a day for 6 days, then 7 times on day 7)",
          ref_zh: "约书亚记 6:3–4, 15（前六天每天一圈，第七天七圈）" },
      ],
    },

    {
      en: "Jesus' Miracles", zh: "耶稣的神迹",
      questions: [
        { q_en: "Jesus walked on top of what?",
          q_zh: "耶稣在什么上面行走？",
          image: "", answer_image: "images/walk-on-water.svg",
          a_en: "Water", a_zh: "水面上",
          ref_en: "Matthew 14:25", ref_zh: "马太福音 14:25" },
        { q_en: "What was Jesus' first miracle?",
          q_zh: "耶稣行的第一个神迹是什么？",
          image: "", answer_image: "images/water-to-wine.svg",
          choices: [
            ["Calming the storm", "平静风浪"],
            ["Turning water into wine", "把水变成酒"],
            ["Raising Lazarus", "叫拉撒路复活"],
            ["Feeding the 5,000", "喂饱五千人"],
          ],
          correct: "B",
          ref_en: "John 2:11 (at a wedding in Cana)", ref_zh: "约翰福音 2:11（在迦拿的婚宴上）" },
        { q_en: "Jesus fed how many people with five loaves and two fish?",
          q_zh: "耶稣用五饼二鱼喂饱了多少人？",
          image: "images/loaves-fish.svg", answer_image: "",
          choices: [
            ["Exactly 5,000", "正好五千人"],
            ["Fewer than 5,000", "不到五千人"],
            ["More than 5,000", "超过五千人"],
            ["Only the 12 disciples", "只有十二个门徒"],
          ],
          correct: "C",
          ref_en: "Matthew 14:21 (5,000 men, plus women and children)", ref_zh: "马太福音 14:21（男人约五千，还有妇女和孩子）" },
        { q_en: "Jesus healed a blind man by putting what on his eyes?",
          q_zh: "耶稣用什么抹在瞎子的眼睛上医好他？",
          image: "images/eye.svg", answer_image: "",
          a_en: "Mud made with his spit!", a_zh: "用唾沫和的泥！",
          ref_en: "John 9:6–7", ref_zh: "约翰福音 9:6–7" },
        { q_en: "Jesus healed 10 lepers. How many came back to say thank you?",
          q_zh: "耶稣医好了十个长大麻风的人，有几个回来感谢他？",
          image: "", answer_image: "images/ten-lepers.svg",
          choices: [
            ["10", "十个"],
            ["5", "五个"],
            ["1", "一个"],
            ["0", "一个也没有"],
          ],
          correct: "C",
          ref_en: "Luke 17:15–17", ref_zh: "路加福音 17:15–17" },
      ],
    },

    {
      en: "Miscellaneous", zh: "综合问答",
      questions: [
        { q_en: "What did God create on the very first day?",
          q_zh: "神在第一天创造了什么？",
          image: "", answer_image: "images/first-light.svg",
          a_en: "Light", a_zh: "光",
          ref_en: "Genesis 1:3–5", ref_zh: "创世记 1:3–5" },
        { q_en: "Which of these was one of Jesus' 12 disciples?",
          q_zh: "下面哪一位是耶稣的十二门徒之一？",
          image: "", answer_image: "images/fishing-boat.svg",
          choices: [
            ["Luke", "路加"],
            ["Andrew", "安得烈"],
            ["Noah", "挪亚"],
            ["Paul", "保罗"],
          ],
          correct: "B",
          ref_en: "Matthew 10:2", ref_zh: "马太福音 10:2" },
        { q_en: "What is the full name of our church?",
          q_zh: "我们教会的全名是什么？",
          image: "images/church.svg", answer_image: "",
          choices: [
            ["The Church of Jesus Christ", "耶稣基督的教会"],
            ["Bukit Batok Presbyterian Church", "武吉巴督长老会教会"],
            ["Bukit Batok Providence Presbyterian Church", "长老会恩泽堂武吉巴督"],
            ["Providence Presbyterian Church Bukit Batok", "武吉巴督长老会恩泽堂"],
          ],
          correct: "C" },
        { q_en: "Jesus was born in Bethlehem. What town did he grow up in?",
          q_zh: "耶稣生在伯利恒，他是在哪个城长大的？",
          image: "images/nazareth.svg", answer_image: "",
          a_en: "Nazareth", a_zh: "拿撒勒",
          ref_en: "Luke 2:39–40", ref_zh: "路加福音 2:39–40" },
        { q_en: "Jesus is called “Immanuel.” What does Immanuel mean?",
          q_zh: "耶稣又叫“以马内利”，以马内利是什么意思？",
          image: "images/immanuel.svg", answer_image: "",
          choices: [
            ["King of kings", "万王之王"],
            ["God with us", "神与我们同在"],
            ["Prince of Peace", "和平的君"],
            ["Good Shepherd", "好牧人"],
          ],
          correct: "B",
          ref_en: "Matthew 1:23", ref_zh: "马太福音 1:23" },
      ],
    },

    {
      en: "Bible Basics", zh: "圣经常识",
      questions: [
        { q_en: "What is the first book of the Bible?",
          q_zh: "圣经的第一卷书是什么？",
          image: "images/open-bible.svg", answer_image: "",
          a_en: "Genesis", a_zh: "创世记" },
        { q_en: "Who in the Bible had no mom or dad?",
          q_zh: "圣经里谁没有爸爸妈妈？",
          image: "", answer_image: "images/garden-eden.svg",
          a_en: "Adam and Eve — God made them!", a_zh: "亚当和夏娃，是神造的！",
          ref_en: "Genesis 2:7, 2:22", ref_zh: "创世记 2:7，2:22" },
        { q_en: "Finish John 3:16: “For God so loved the ___ that he gave his ______”",
          q_zh: "填空（约翰福音3:16）：“神爱__，甚至将他的____赐给他们”",
          image: "", answer_image: "images/world-heart.svg",
          a_en: "World, one and only Son", a_zh: "世人，独生子",
          ref_en: "John 3:16", ref_zh: "约翰福音 3:16" },
        { q_en: "What are the two main parts of the Bible?",
          q_zh: "圣经分为哪两大部分？",
          image: "", answer_image: "images/two-testaments.svg",
          a_en: "Old and New Testament", a_zh: "旧约和新约" },
        { q_en: "How many books are in the Bible?",
          q_zh: "圣经一共有多少卷书？",
          image: "images/bookshelf.svg", answer_image: "",
          choices: [
            ["12", "十二卷"],
            ["39", "三十九卷"],
            ["66", "六十六卷"],
            ["100", "一百卷"],
          ],
          correct: "C" },
      ],
    },

  ],

  // The last question, where teams bet their points / 最后一题（下注题）
  final: {
    category_en: "The First Christmas", category_zh: "第一个圣诞节",
    q_en: "In Luke 2, who did the angels tell first about Jesus' birth?",
    q_zh: "在路加福音第2章，天使最先把耶稣降生的好消息告诉了谁？",
    image: "", answer_image: "images/shepherds.svg",
    a_en: "The shepherds", a_zh: "牧羊人",
    ref_en: "Luke 2:8–11", ref_zh: "路加福音 2:8–11",
  },
};
