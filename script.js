// 占卜結果資料整理 (方便後續修改成其他預測主題)
const fortuneData = [
    {
        name: "大吉：太陽星高照 ☀️",
        desc: "光芒四射的一天，所有的陰霾都會被驅散，好運將圍繞著你！",
        work: "付出終將獲得認可，今天是提案或展現能力的好時機。",
        study: "思緒清晰，學習效率極高，難題迎刃而解。",
        love: "魅力無法擋！單身者有機會遇到心儀對象，有伴者感情升溫。",
        money: "財運亨通，可能會有意想不到的收入或不錯的投資回報。",
        conclusion: "「勇敢地向前走吧，宇宙的光全打在你身上！」"
    },
    {
        name: "中吉：星月交輝 🌙",
        desc: "溫和而順遂的運勢，像夜晚的微風般舒爽。",
        work: "雖然沒有大起大落，但穩定中求進步，合作計畫順利。",
        study: "適合按照計畫好好複習，會有不錯的吸收效果。",
        love: "平淡是福，一個簡單的問候就能讓彼此感到溫暖。",
        money: "適合穩健理財，避免高風險投資，可能會有小額進帳。",
        conclusion: "「在平靜中醞釀力量，美好的事物正在發生。」"
    },
    {
        name: "小吉：流星劃過 🌠",
        desc: "會有瞬間的驚喜與微小的好運降臨。",
        work: "某個卡關的問題靈光一閃找到了解法。",
        study: "接觸到新的知識領域，讓你產生了濃厚的興趣。",
        love: "不經意的眼神交會或巧合，會帶來心跳加速的感覺。",
        money: "小確幸找上門，可能是發票中獎或買到打折好物。",
        conclusion: "「記得抓住那些微小而閃亮的瞬間。」"
    },
    {
        name: "吉：微風輕拂 🍃",
        desc: "舒適踏實的一天，適合放慢腳步享受生活。",
        work: "工作游刃有餘，可以嘗試整理環境或優化工作流程。",
        study: "不要給自己太大壓力，輕鬆閱讀反而能記住更多。",
        love: "與伴侶一起散步或享受美食，能大大提升幸福感。",
        money: "收支平衡，可以花點小錢犒賞自己昨日的辛勞。",
        conclusion: "「順著風的方向走，一切都會剛好。」"
    },
    {
        name: "末吉：星雲流轉 🌌",
        desc: "事物正處於轉變期，雖然看不清全貌，但朝著好的方向發展。",
        work: "可能會接手不熟悉的任務，把它當作成長的機會吧。",
        study: "遇到瓶頸時不妨換個環境讀書，會有意想不到的效果。",
        love: "感情處於曖昧或摸索期，多一點耐心去了解對方。",
        money: "目前還不到收穫的時候，請繼續耐心培養你的財富樹。",
        conclusion: "「改變往往伴隨不安，但美麗的星雲總在混沌中誕生。」"
    },
    {
        name: "平：靜水深流 💧",
        desc: "波瀾不驚的一天，沒有好壞之分，全看你的心態。",
        work: "按部就班完成例行公事，避免在今天做重大決策。",
        study: "維持日常的學習節奏即可，不用勉強自己熬夜。",
        love: "給彼此一點獨處的空間，有時候距離也是一種美。",
        money: "守財為主，控制不必要的開銷。",
        conclusion: "「平靜本身就是一種強大的力量。」"
    },
    {
        name: "小凶：烏雲蔽月 ☁️",
        desc: "稍微有點不順心，但只要保持冷靜就能化解。",
        work: "可能會遇到溝通上的誤會，發送訊息前請多檢查一次。",
        study: "容易分心，建議把手機放遠一點，專注眼前的書本。",
        love: "別因為疲勞把情緒發洩在親近的人身上。",
        money: "容易因為衝動消費而後悔，掏出錢包前請數到三。",
        conclusion: "「烏雲總會散去，月亮依然會在那裡。」"
    },
    {
        name: "凶：逆風飛行 🌪️",
        desc: "阻礙較多的一天，需要耗費更多力氣去應對。",
        work: "突發狀況頻傳，請備好備案，並隨時尋求同事支援。",
        study: "感到挫折是正常的，停下來休息一下再出發吧。",
        love: "容易產生爭執，今天最好的策略是傾聽與退讓。",
        money: "當心掉落物品或意外支出，保管好隨身財物。",
        conclusion: "「逆風雖然辛苦，但這正是飛得更高的機會。」"
    },
    {
        name: "大凶：隕石來襲 ☄️",
        desc: "運勢處於低谷，宜靜不宜動。",
        work: "容易犯下粗心的錯誤，重要文件務必請他人覆核。",
        study: "效率低下，不如把心思放在整理筆記或早點睡覺。",
        love: "爛桃花或感情危機出現，保持理智，不要倉促做決定。",
        money: "破財危機，絕對不要在今天參與任何賭博或投資。",
        conclusion: "「觸底就會反彈，今天只要平安度過就是最大的勝利！」"
    },
    {
        name: "神秘運勢：幸運星眷顧 🦄",
        desc: "這是一個隱藏的奇蹟運勢，你被宇宙深愛的能量包圍著！",
        work: "貴人運極佳，長輩或主管會給你意想不到的幫助。",
        study: "如有神助，猜題神準，連猜對的機率都大增。",
        love: "驚喜就在轉角處，準備好迎接浪漫的相遇吧。",
        money: "今天你就是錦鯉本鯉，不管做什麼都有好運氣！",
        conclusion: "「你就是宇宙中最特別的那個存在，好好享受今天吧！」"
    }
];

// 取得 DOM 元素
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');
const drawSection = document.getElementById('draw-section');
const loadingSection = document.getElementById('loading');
const resultSection = document.getElementById('result-section');

// 結果欄位
const resName = document.getElementById('result-name');
const resDesc = document.getElementById('result-desc');
const resWork = document.getElementById('res-work');
const resStudy = document.getElementById('res-study');
const resLove = document.getElementById('res-love');
const resMoney = document.getElementById('res-money');
const resConclusion = document.getElementById('result-conclusion');

// 抽取運勢邏輯
function drawFortune() {
    // 隱藏抽取按鈕，顯示載入動畫
    drawSection.classList.add('hidden');
    loadingSection.classList.remove('hidden');

    // 模擬占卜過程的延遲 (1.5秒) 增加儀式感
    setTimeout(() => {
        // 隨機選擇結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const result = fortuneData[randomIndex];

        // 填入資料
        resName.textContent = result.name;
        resDesc.textContent = result.desc;
        resWork.textContent = result.work;
        resStudy.textContent = result.study;
        resLove.textContent = result.love;
        resMoney.textContent = result.money;
        resConclusion.textContent = result.conclusion;

        // 隱藏載入，顯示結果
        loadingSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
    }, 1500);
}

// 重新占卜邏輯
function resetFortune() {
    // 將結果隱藏，重新顯示抽取按鈕
    resultSection.classList.add('hidden');
    drawSection.classList.remove('hidden');
}

// 綁定事件
drawBtn.addEventListener('click', drawFortune);
resetBtn.addEventListener('click', resetFortune);
