import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Flame,
  Heart,
  ChefHat,
  Search,
  Plus,
  CheckCircle2,
  Award,
  Users,
  Radio,
  BarChart3,
  Sliders,
  Compass,
  MessageCircle,
  Send,
  Utensils,
  Bookmark,
  TrendingUp,
  Info,
  X,
  ArrowRight,
  RefreshCw,
  Star,
} from "lucide-react";

// ==========================================
// 初始模擬資料庫：以「小磨坊椰奶」為核心的風味圖譜
// ==========================================
const INITIAL_NODES = [
  {
    id: "core-coconut",
    type: "core",
    label: "小磨坊 椰奶",
    subLabel: "核心風味基底",
    x: 400,
    y: 280,
    radius: 46,
    color: "#F8F5F0",
    borderColor: "#D69E2E",
    textColor: "#181A1F",
    description:
      "嚴選成熟椰肉鮮榨，質地濃郁滑順、無人工香精。不僅能做南洋咖哩與甜點，更能中和辛香料的刺激感，創造溫潤厚實的層次。",
    tags: ["Fun", "Fashion", "Health", "Hobby"],
  },
  // 料理節點 (Dishes)
  {
    id: "dish-green-curry",
    type: "dish",
    label: "泰式綠咖哩嫩雞",
    calories: 520,
    prepTime: "20 分鐘",
    isTrending: true,
    badge: "官方已試做驗證",
    creator: "小磨坊研發廚房",
    cookedCount: 428,
    savedCount: 890,
    x: 210,
    y: 145,
    radius: 34,
    tags: ["Fun", "Hobby"],
    spices: ["小磨坊 綠咖哩粉", "小磨坊 檸檬葉"],
    ingredients: ["去骨雞腿肉", "小磨坊 椰奶", "茄子", "九層塔"],
    pairingLogic:
      "椰奶的天然乳脂能完美包覆綠咖哩的辛辣，讓辣度轉為溫潤回甘，同時鎖住雞肉水份。",
    steps: [
      "熱鍋下少許油，炒香小磨坊綠咖哩粉釋放香氣。",
      "加入雞腿肉煎至表面微焦，倒入半罐小磨坊椰奶煨煮 8 分鐘。",
      "放入茄子與剩餘椰奶煮滾，起鍋前撒上九層塔與檸檬葉即可。",
    ],
  },
  {
    id: "dish-oatmeal",
    type: "dish",
    label: "肉桂椰香隔夜燕麥",
    calories: 285,
    prepTime: "5 分鐘",
    isTrending: false,
    badge: "官方已試做驗證",
    creator: "營養師聯名企劃",
    cookedCount: 315,
    savedCount: 740,
    x: 600,
    y: 140,
    radius: 33,
    tags: ["Health", "Hobby"],
    spices: ["小磨坊 肉桂粉", "小磨坊 薑黃粉"],
    ingredients: ["大燕麥片", "小磨坊 椰奶", "奇亞籽", "香蕉"],
    pairingLogic:
      "以植物性椰奶取代高脂鮮奶油，搭配肉桂粉提升自然甜感，無需額外加糖即可擁有豐富香氣，低卡又具飽足感。",
    steps: [
      "將燕麥片、奇亞籽與小磨坊椰奶以 1:1.5 比例混合均勻。",
      "撒入半匙小磨坊肉桂粉增添溫暖木質香氣，冷藏靜置一晚。",
      "隔日取出放上香蕉切片即可享用。",
    ],
  },
  {
    id: "dish-three-cup",
    type: "dish",
    label: "椰香台式三杯杏鮑菇",
    calories: 360,
    prepTime: "15 分鐘",
    isTrending: true,
    badge: "黑客松冠軍投稿",
    creator: "@深夜食堂阿哲",
    cookedCount: 612,
    savedCount: 1320,
    x: 625,
    y: 380,
    radius: 36,
    tags: ["Fashion", "Fun"],
    spices: ["小磨坊 五香粉", "小磨坊 黑胡椒粒", "小磨坊 蒜風味油"],
    ingredients: ["杏鮑菇", "小磨坊 椰奶", "老薑", "九層塔"],
    pairingLogic:
      "顛覆傳統台菜想像！在醬油收汁前加入少量椰奶與五香粉，形成類似「南洋沙嗲醬」的濃稠焦糖掛汁效果。",
    steps: [
      "用小磨坊蒜風味油煸香薑片，下滾刀塊杏鮑菇炒至出水微焦。",
      "加入醬油、米酒與少許小磨坊五香粉拌炒均勻。",
      "倒入 80ml 小磨坊椰奶大火收汁至濃稠，起鍋前拌入九層塔與黑胡椒粒。",
    ],
  },
  {
    id: "dish-seafood-pot",
    type: "dish",
    label: "南洋薑黃椰奶海鮮鍋",
    calories: 460,
    prepTime: "25 分鐘",
    isTrending: true,
    badge: "官方已試做驗證",
    creator: "小磨坊研發廚房",
    cookedCount: 510,
    savedCount: 980,
    x: 195,
    y: 410,
    radius: 35,
    tags: ["Fashion", "Health"],
    spices: ["小磨坊 薑黃粉", "小磨坊 香蒜粒"],
    ingredients: ["白蝦", "蛤蜊", "小磨坊 椰奶", "高麗菜", "豆腐"],
    pairingLogic:
      "薑黃粉富含薑黃素（Health），與椰奶中的油脂結合後能大幅提升人體吸收率，金黃湯頭視覺感滿分！",
    steps: [
      "爆香小磨坊香蒜粒與薑黃粉，炒出金黃色澤與辛香。",
      "加入高湯與高麗菜煮軟，倒入整罐小磨坊椰奶轉小火。",
      "放入白蝦、蛤蜊與嫩豆腐煮熟即完成濃郁金湯鍋。",
    ],
  },
  {
    id: "dish-taro-sago",
    type: "dish",
    label: "經典椰奶芋頭西米露",
    calories: 390,
    prepTime: "30 分鐘",
    isTrending: false,
    badge: "官方已試做驗證",
    creator: "小磨坊經典庫",
    cookedCount: 840,
    savedCount: 1560,
    x: 400,
    y: 470,
    radius: 32,
    tags: ["Hobby", "Fun"],
    spices: ["小磨坊 肉桂粉"],
    ingredients: ["大甲芋頭", "西谷米", "小磨坊 椰奶", "冰糖"],
    pairingLogic:
      "芋頭澱粉融化於椰奶中形成天然絲滑口感，點綴微量肉桂粉可提升甜點的立體層次。",
    steps: [
      "芋頭切塊蒸熟後，一半壓成泥、一半保留顆粒感。",
      "西谷米煮至透明撈起冰鎮。",
      "將芋泥、小磨坊椰奶與少許冰糖小火煮勻，加入西谷米與芋頭塊即可。",
    ],
  },
  // 香辛料衛星節點 (Spices)
  {
    id: "spice-curry",
    type: "spice",
    label: "綠咖哩粉",
    x: 120,
    y: 250,
    radius: 22,
    description: "香茅、南薑與綠辣椒黃金比例研磨，與椰奶是天生一對。",
  },
  {
    id: "spice-turmeric",
    type: "spice",
    label: "薑黃粉",
    x: 320,
    y: 100,
    radius: 22,
    description: "天然金黃色澤與大地香氣，需搭配油脂（如椰奶）更能釋放營養。",
  },
  {
    id: "spice-five",
    type: "spice",
    label: "五香粉",
    x: 520,
    y: 460,
    radius: 22,
    description: "台式經典靈魂香料，遇上椰奶能激盪出類沙嗲的跨界驚喜。",
  },
  {
    id: "spice-cinnamon",
    type: "spice",
    label: "肉桂粉",
    x: 485,
    y: 105,
    radius: 22,
    description: "溫暖甜香，能大幅減少甜點與燕麥飲的精製糖用量。",
  },
];

const INITIAL_LINKS = [
  { source: "core-coconut", target: "dish-green-curry" },
  { source: "core-coconut", target: "dish-oatmeal" },
  { source: "core-coconut", target: "dish-three-cup" },
  { source: "core-coconut", target: "dish-seafood-pot" },
  { source: "core-coconut", target: "dish-taro-sago" },
  { source: "core-coconut", target: "spice-curry" },
  { source: "core-coconut", target: "spice-turmeric" },
  { source: "core-coconut", target: "spice-five" },
  { source: "core-coconut", target: "spice-cinnamon" },
  // 跨節點關聯
  { source: "spice-curry", target: "dish-green-curry" },
  { source: "spice-turmeric", target: "dish-seafood-pot" },
  { source: "spice-turmeric", target: "dish-oatmeal" },
  { source: "spice-five", target: "dish-three-cup" },
  { source: "spice-cinnamon", target: "dish-oatmeal" },
  { source: "spice-cinnamon", target: "dish-taro-sago" },
];

// 黑客松排行榜初始資料
const INITIAL_HACKATHON_ENTRIES = [
  {
    id: "hack-1",
    rank: 1,
    title: "椰香台式三杯杏鮑菇（無肉也超下飯！）",
    creator: "@深夜食堂阿哲",
    category: "創意跨界挑戰",
    spicesUsed: ["小磨坊 椰奶", "小磨坊 五香粉", "黑胡椒粒"],
    votes: 1420,
    cookedCount: 612,
    status: "官方已試做・圖譜永久留名",
    chefComment:
      "研發主廚評語：五香粉與椰奶收汁後的焦糖香氣非常驚艷，完全打破台菜框架！",
    hasVoted: false,
    hasCooked: false,
  },
  {
    id: "hack-2",
    rank: 2,
    title: "月底救星！80元電鍋椰奶咖哩馬鈴薯燉肉",
    creator: "@政大租屋小廚娘",
    category: "Struggle Meal 省錢挑戰",
    spicesUsed: ["小磨坊 椰奶", "小磨坊 印度咖哩粉"],
    votes: 1185,
    cookedCount: 489,
    status: "官方已試做・圖譜永久留名",
    chefComment:
      "小編試吃心得：一鍵按下電鍋就完成，濃郁度堪比餐廳，大學生必學！",
    hasVoted: false,
    hasCooked: false,
  },
  {
    id: "hack-3",
    rank: 3,
    title: "微醺大人味：肉桂椰奶冰滴咖啡凍",
    creator: "@CoffeeHolics_TW",
    category: "潮流甜點挑戰",
    spicesUsed: ["小磨坊 椰奶", "小磨坊 肉桂粉"],
    votes: 960,
    cookedCount: 310,
    status: "直播試吃候選",
    chefComment: "社群熱議中：視覺分層超好拍，IG 打卡跟做率持續攀升！",
    hasVoted: false,
    hasCooked: false,
  },
  {
    id: "hack-4",
    rank: 4,
    title: "10分鐘高蛋白椰香薑黃炒嫩蛋吐司",
    creator: "@健身巨巨阿凱",
    category: "低卡健康挑戰",
    spicesUsed: ["小磨坊 椰奶", "小磨坊 薑黃粉", "白胡椒粉"],
    votes: 740,
    cookedCount: 275,
    status: "社群人氣投稿",
    chefComment: "用椰奶取代鮮奶炒蛋，滑嫩度提升一個檔次！",
    hasVoted: false,
    hasCooked: false,
  },
];

export default function App() {
  // 主分頁切換狀態
  const [activeTab, setActiveTab] = useState("graph"); // 'graph' | 'mascot' | 'hackathon'

  // ==========================================
  // Tab 1: 知識圖譜狀態 (2F2H)
  // ==========================================
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [links, setLinks] = useState(INITIAL_LINKS);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [maxCalories, setMaxCalories] = useState(700); // Health 篩選
  const [onlyTrending, setOnlyTrending] = useState(false); // Fashion 篩選
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);

  // 新增自創節點表單狀態
  const [newDishName, setNewDishName] = useState("");
  const [newDishCalories, setNewDishCalories] = useState(420);
  const [newDishSpice, setNewDishSpice] = useState("小磨坊 薑黃粉");
  const [newDishLogic, setNewDishLogic] = useState("");
  const [newDishSteps, setNewDishSteps] = useState("");

  // ==========================================
  // Tab 2: AI 吉祥物共創狀態 (動力 3)
  // ==========================================
  const availableIngredients = [
    "雞胸肉",
    "杏鮑菇",
    "高麗菜",
    "豆腐",
    "馬鈴薯",
    "白蝦",
    "蛤蜊",
    "香蕉",
    "燕麥片",
    "義大利麵",
  ];
  const availableSpices = [
    "小磨坊 綠咖哩粉",
    "小磨坊 薑黃粉",
    "小磨坊 五香粉",
    "小磨坊 肉桂粉",
    "小磨坊 義式香料",
    "小磨坊 黑胡椒粒",
  ];

  const [selectedIngredients, setSelectedIngredients] = useState([
    "雞胸肉",
    "馬鈴薯",
  ]);
  const [customIngredient, setCustomIngredient] = useState("");
  const [selectedSpice, setSelectedSpice] = useState("小磨坊 薑黃粉");
  const [selectedPathIndex, setSelectedPathIndex] = useState(0);
  const [creaminess, setCreaminess] = useState(75);
  const [spiceLevel, setSpiceLevel] = useState(60);
  const [creativityLevel, setCreativityLevel] = useState(80);
  const [customCoCreatedName, setCustomCoCreatedName] = useState("");
  const [publishSuccessToast, setPublishSuccessToast] = useState(false);

  // ==========================================
  // Tab 3: 黑客松 & 直播狀態 (動力 5 & 6)
  // ==========================================
  const [hackathonEntries, setHackathonEntries] = useState(
    INITIAL_HACKATHON_ENTRIES,
  );
  const [livePollOptions, setLivePollOptions] = useState([
    { id: "opt-a", label: "A. 椰奶臭豆腐鍋（暗黑跨界挑戰）", votes: 184 },
    { id: "opt-b", label: "B. 椰香五香滷肉飯（台洋混血）", votes: 245 },
    { id: "opt-c", label: "C. 肉桂椰奶拿鐵泡麵（獵奇實驗）", votes: 92 },
  ]);
  const [userLiveVotedId, setUserLiveVotedId] = useState(null);
  const [liveMessages, setLiveMessages] = useState([
    {
      user: "小磨坊研發主廚",
      text: "大家好！今天現場直接實測黑客松前三名料理！",
      isOfficial: true,
    },
    {
      user: "台南吃貨小王",
      text: "投 B 一票！想看椰奶加滷肉飯到底會不會變沙嗲味 XD",
      isOfficial: false,
    },
    {
      user: "CocoLover",
      text: "昨天剛跟做了第一名的三杯杏鮑菇，加椰奶收汁真的超神！",
      isOfficial: false,
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  // 取得目前選取的節點詳細資料
  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || nodes[0],
    [nodes, selectedNodeId],
  );

  // 判斷節點在當前 2F2H 篩選下是否高亮顯示
  const isNodeHighlighted = (node) => {
    if (node.type !== "dish") return true;
    const passHealth = node.calories <= maxCalories;
    const passFashion = !onlyTrending || node.isTrending;
    return passHealth && passFashion;
  };

  // 處理「跟做 +1」與「收藏」
  const handleCookedIt = (nodeId) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId ? { ...n, cookedCount: (n.cookedCount || 0) + 1 } : n,
      ),
    );
  };

  const handleSaveRecipe = (nodeId) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId ? { ...n, savedCount: (n.savedCount || 0) + 1 } : n,
      ),
    );
  };

  // 新增自創節點至圖譜 (進階玩家 / AI 共創共用邏輯)
  const addNodeToGraph = ({
    label,
    calories,
    spice,
    logic,
    steps,
    badge = "✨ 使用者自創節點",
    creator = "風味實驗家 (你)",
  }) => {
    const newId = `dish-custom-${Date.now()}`;
    // 計算一個不重疊的圓周位置
    const angle = Math.random() * Math.PI * 2;
    const dist = 175 + Math.random() * 45;
    const newX = Math.max(90, Math.min(710, 400 + Math.cos(angle) * dist));
    const newY = Math.max(85, Math.min(485, 280 + Math.sin(angle) * dist));

    const newNode = {
      id: newId,
      type: "dish",
      label,
      calories: Number(calories) || 400,
      prepTime: "15 分鐘",
      isTrending: true,
      badge,
      creator,
      cookedCount: 1,
      savedCount: 1,
      x: newX,
      y: newY,
      radius: 35,
      tags: ["Fun", "Fashion", "Hobby"],
      spices: [spice],
      ingredients: ["小磨坊 椰奶", ...selectedIngredients],
      pairingLogic:
        logic || "透過數位磨坊 AI 協作與社群靈感激盪出的專屬風味組合！",
      steps: steps
        ? steps.split("\n").filter(Boolean)
        : [
            `準備食材與小磨坊椰奶，先將 ${spice} 炒出基底香氣。`,
            "倒入小磨坊椰奶與主食材小火煨煮入味，依個人喜好調整濃稠度即可上桌！",
          ],
    };

    const newLinks = [{ source: "core-coconut", target: newId }];
    // 若選擇的香料也在圖譜上，建立連線
    const matchedSpiceNode = nodes.find(
      (n) => n.type === "spice" && spice.includes(n.label),
    );
    if (matchedSpiceNode) {
      newLinks.push({ source: matchedSpiceNode.id, target: newId });
    }

    setNodes((prev) => [...prev, newNode]);
    setLinks((prev) => [...prev, ...newLinks]);
    setSelectedNodeId(newId);
  };

  const handleCreateCustomNodeSubmit = (e) => {
    e.preventDefault();
    if (!newDishName.trim()) return;
    addNodeToGraph({
      label: newDishName.trim(),
      calories: newDishCalories,
      spice: newDishSpice,
      logic: newDishLogic,
      steps: newDishSteps,
      badge: "進階玩家自創節點",
    });
    setNewDishName("");
    setNewDishLogic("");
    setNewDishSteps("");
    setShowAddNodeModal(false);
  };

  // Tab 2: 食材選擇切換 (最多3種)
  const toggleIngredient = (item) => {
    if (selectedIngredients.includes(item)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== item));
    } else if (selectedIngredients.length < 3) {
      setSelectedIngredients([...selectedIngredients, item]);
    }
  };

  const handleAddCustomIngredient = (e) => {
    e.preventDefault();
    if (!customIngredient.trim() || selectedIngredients.length >= 3) return;
    if (!selectedIngredients.includes(customIngredient.trim())) {
      setSelectedIngredients([...selectedIngredients, customIngredient.trim()]);
    }
    setCustomIngredient("");
  };

  // 根據選擇的食材與香料，動態生成 3 種 AI 風味路徑
  const aiFlavorPaths = useMemo(() => {
    const ingText =
      selectedIngredients.length > 0
        ? selectedIngredients.join("與")
        : "手邊鮮蔬";
    return [
      {
        title: "南洋濃郁咖哩風",
        tag: "Fun 經典不敗",
        defaultName: `南洋椰香${selectedIngredients[0] || "鮮蔬"}燉鍋`,
        desc: `以「小磨坊 椰奶」為絲滑基底，融合「${selectedSpice}」的辛香層次，將${ingText}燉煮出濃郁下飯的異國風情。`,
        estimatedCal: 460,
      },
      {
        title: "台洋混血三杯收汁風",
        tag: "Fashion 創意話題",
        defaultName: `創意椰奶三杯炒${selectedIngredients[0] || "時蔬"}`,
        desc: `打破傳統台式熱炒做法！在醬香收汁最後加入高濃度椰奶，讓${ingText}裹上一層類似沙嗲的焦糖奶香。`,
        estimatedCal: 390,
      },
      {
        title: "輕盈低卡溫沙拉/湯品風",
        tag: "Health 輕食無負擔",
        defaultName: `低卡椰香${selectedIngredients[0] || "鮮蔬"}溫萃湯`,
        desc: `減量油脂、以椰奶天然植物乳脂帶出${ingText}的清甜，搭配「${selectedSpice}」提味，兼具健康與儀式感。`,
        estimatedCal: 295,
      },
    ];
  }, [selectedIngredients, selectedSpice]);

  const activeFlavorPath = aiFlavorPaths[selectedPathIndex] || aiFlavorPaths[0];
  const finalDishTitle =
    customCoCreatedName.trim() || activeFlavorPath.defaultName;

  // AI 吉祥物即時動態回饋語氣
  const mascotDynamicFeedback = useMemo(() => {
    if (selectedIngredients.length === 0) {
      return "嗨！我是磨坊小精靈～快告訴我你冰箱裡現在有哪 1～3 種食材，我們一起用小磨坊椰奶變磨術吧！";
    }
    if (creativityLevel >= 80 && selectedSpice.includes("五香粉")) {
      return `哇！用「${selectedIngredients.join("＋")}」搭配椰奶與五香粉，這是台洋混血的最高境界！絕對能成為黑客松黑馬！`;
    }
    if (creaminess >= 80) {
      return `濃郁系愛好者！把椰奶濃度拉到 ${creaminess}%，能完美包覆「${selectedSpice}」的香氣，口感超級滑順～`;
    }
    if (spiceLevel >= 80) {
      return `香料層次拉滿 ${spiceLevel}%！「${selectedSpice}」的奔放香氣配上椰奶的溫潤，這道「${finalDishTitle}」完全是你獨創的風味！`;
    }
    return `好棒的組合！「${selectedIngredients.join("、")}」跟小磨坊椰奶超搭，試著微調下方的風味滑桿，打造專屬你的獨家比例吧！`;
  }, [
    selectedIngredients,
    selectedSpice,
    creaminess,
    spiceLevel,
    creativityLevel,
    finalDishTitle,
  ]);

  const handlePublishAiDish = () => {
    addNodeToGraph({
      label: finalDishTitle,
      calories: activeFlavorPath.estimatedCal,
      spice: selectedSpice,
      logic: `${activeFlavorPath.desc}（專屬參數：椰奶濃郁度 ${creaminess}% / 香料層次 ${spiceLevel}%）`,
      badge: "🤖 AI 吉祥物人機共創",
      creator: "風味實驗家 (你)",
    });
    setPublishSuccessToast(true);
    setTimeout(() => {
      setPublishSuccessToast(false);
      setActiveTab("graph");
    }, 1400);
  };

  // Tab 3: 黑客松投票與跟做互動
  const handleHackathonVote = (id) => {
    setHackathonEntries((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                votes: item.hasVoted ? item.votes - 1 : item.votes + 1,
                hasVoted: !item.hasVoted,
              }
            : item,
        )
        .sort((a, b) => b.votes - a.votes)
        .map((item, idx) => ({ ...item, rank: idx + 1 })),
    );
  };

  const handleHackathonCook = (id) => {
    setHackathonEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              cookedCount: item.hasCooked
                ? item.cookedCount - 1
                : item.cookedCount + 1,
              hasCooked: !item.hasCooked,
            }
          : item,
      ),
    );
  };

  const handleLivePollVote = (optId) => {
    if (userLiveVotedId) return;
    setUserLiveVotedId(optId);
    setLivePollOptions((prev) =>
      prev.map((opt) =>
        opt.id === optId ? { ...opt, votes: opt.votes + 1 } : opt,
      ),
    );
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setLiveMessages((prev) => [
      ...prev,
      { user: "你 (風味探索者)", text: chatInput.trim(), isOfficial: false },
    ]);
    setChatInput("");
  };

  const totalLiveVotes = livePollOptions.reduce((sum, o) => sum + o.votes, 0);

  return (
    <div className="min-h-screen bg-[#F1EDE3] text-[#3F4635] font-sans selection:bg-[#5F7041] selection:text-[#FBF8F1]">
    {/* ==========================================
          頂部品牌導覽列 (Brand Header)
         ========================================== */}
      <header className="sticky top-0 z-30 bg-[#DEDCCD]/95 backdrop-blur-md border-b border-[#C5C7B5] px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7D8D58] to-[#5F7041] flex items-center justify-center shadow-lg shadow-[#D69E2E]/20">
              <Sparkles className="w-5 h-5 text-[#14161B]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#5F7041]">
                  數位磨坊{" "}
                  <span className="text-[#5F7041] font-semibold">
                    Digital Tomax
                  </span>
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#D69E2E]/15 text-[#5F7041] border border-[#D69E2E]/30">
                  核心主題：小磨坊椰奶
                </span>
              </div>
              <p className="text-xs text-[#716F63]">
                2F2H 原則 × 遊戲化八角框架料理共創生態系
              </p>
            </div>
          </div>

          {/* 3 大核心模組切換器 */}
          <nav className="flex items-center bg-[#E9E4D8] p-1 rounded-xl border border-[#2A2F3B] overflow-x-auto">
            <button
              onClick={() => setActiveTab("graph")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "graph"
                  ? "bg-[#5F7041] text-[#FBF8F1] shadow-md font-bold"
                  : "text-[#716F63] hover:text-[#3F4635] hover:bg-[#E9E4D8]"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>1. 風味知識圖譜 (2F2H)</span>
            </button>

            <button
              onClick={() => setActiveTab("mascot")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "mascot"
                  ? "bg-[#5F7041] text-[#FBF8F1] shadow-md font-bold"
                  : "text-[#716F63] hover:text-[#3F4635] hover:bg-[#E9E4D8]"
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>2. AI 吉祥物共創 (動力3)</span>
            </button>

            <button
              onClick={() => setActiveTab("hackathon")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "hackathon"
                  ? "bg-[#5F7041] text-[#FBF8F1] shadow-md font-bold"
                  : "text-[#716F63] hover:text-[#3F4635] hover:bg-[#E9E4D8]"
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>3. 椰奶黑客松 & 數據閉環 (動力5)</span>
            </button>
          </nav>
        </div>
      </header>

      {/* ==========================================
          主內容區 (Main Content Area)
         ========================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {/* ==============================================================
            TAB 1: 2F2H 風味知識圖譜 (實體專區螢幕 & 線上探索雙棲)
           ============================================================== */}
        {activeTab === "graph" && (
          <div className="space-y-5">
            {/* 2F2H 頂部互動控制列 */}
            <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#5F7041]">
                  <Sliders className="w-4 h-4" />
                  <span>2F2H 探索濾鏡：</span>
                </div>

                {/* Health: 卡路里動態篩選 */}
                <div className="flex items-center gap-3 bg-[#E9E4D8] px-3.5 py-2 rounded-xl border border-[#D6D0BF]">
                  <Heart className="w-4 h-4 text-[#5F7041] shrink-0" />
                  <span className="text-xs text-[#716F63] whitespace-nowrap">
                    Health 熱量上限：
                    <strong className="text-[#5F7041]">
                      {maxCalories} kcal
                    </strong>
                  </span>
                  <input
                    type="range"
                    min="250"
                    max="700"
                    step="25"
                    value={maxCalories}
                    onChange={(e) => setMaxCalories(Number(e.target.value))}
                    className="w-24 sm:w-32 accent-[#7D8D58] cursor-pointer"
                  />
                </div>

                {/* Fashion: 社群熱門話題篩選 */}
                <button
                  onClick={() => setOnlyTrending(!onlyTrending)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                    onlyTrending
                      ? "bg-[#E05A47]/20 border-[#E05A47] text-[#B96752]"
                      : "bg-[#E9E4D8] border-[#D6D0BF] text-[#3F4635] hover:text-white"
                  }`}
                >
                  <Flame
                    className={`w-4 h-4 ${onlyTrending ? "text-[#B96752]" : "text-[#3F4635]"}`}
                  />
                  <span>Fashion 僅顯示社群熱門跨界菜餚</span>
                </button>
              </div>

              {/* 進階玩家路徑：建立自創節點 */}
              <button
                onClick={() => setShowAddNodeModal(true)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#272D38] hover:bg-[#323947] text-[#F8F5F0] border border-[#3E4656] text-xs sm:text-sm font-medium transition-all"
              >
                <Plus className="w-4 h-4 text-[#D69E2E]" />
                <span>進階玩家模式：新增自創椰奶節點</span>
              </button>
            </div>

            {/* 圖譜主舞台 + 右側食譜詳情抽屜 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 左側 7 欄：互動式知識圖譜 SVG */}
              <div className="lg:col-span-7 bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="flex items-center justify-between mb-2 z-10">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D69E2E] font-semibold">
                      Interactive Flavor Knowledge Graph
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-[#3F4635]">
                      點擊任一節點，展開「小磨坊椰奶」的風味宇宙
                    </h2>
                  </div>
                  <div className="hidden sm:flex items-center gap-3 text-xs text-[#716F63]">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F8F5F0] border border-[#D69E2E] inline-block"></span>
                      核心產品
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D69E2E] inline-block"></span>
                      關聯料理
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#38B2AC] inline-block"></span>
                      協同香料
                    </span>
                  </div>
                </div>

                {/* SVG 關聯圖畫布 */}
                <div className="w-full aspect-[4/3] bg-[#FBF8F1] rounded-xl border border-[#D6D0BF] relative">
                  <svg
                    viewBox="0 0 800 560"
                    className="w-full h-full select-none"
                  >
                    <defs>
                      <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                        <stop
                          offset="0%"
                          stopColor="#D69E2E"
                          stopOpacity="0.35"
                        />
                        <stop
                          offset="100%"
                          stopColor="#D69E2E"
                          stopOpacity="0"
                        />
                      </radialGradient>
                    </defs>

                    {/* 背景裝飾同心圓 */}
                    <circle
                      cx="400"
                      cy="280"
                      r="140"
                      fill="none"
                      stroke="#DDD7C8"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="400"
                      cy="280"
                      r="235"
                      fill="none"
                      stroke="#DDD7C8"
                      strokeDasharray="6 6"
                    />
                    <circle cx="400" cy="280" r="110" fill="url(#coreGlow)" />

                    {/* 繪製連線 (Links) */}
                    {links.map((link, i) => {
                      const sourceNode = nodes.find(
                        (n) => n.id === link.source,
                      );
                      const targetNode = nodes.find(
                        (n) => n.id === link.target,
                      );
                      if (!sourceNode || !targetNode) return null;

                      const isConnectedToSelected =
                        link.source === selectedNodeId ||
                        link.target === selectedNodeId;
                        // 尚未點選，或不是相關連線，就不繪製
                      if (!isConnectedToSelected) return null;  
                      const targetVisible =
                        isNodeHighlighted(targetNode) &&
                        isNodeHighlighted(sourceNode);

                      return (
                        <line
                          key={i}
                          x1={sourceNode.x}
                          y1={sourceNode.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke={isConnectedToSelected ? "#5F7041" : "#B7B29F"}
                          strokeWidth={isConnectedToSelected ? 2.8 : 1.4}
                          strokeOpacity={
                            targetVisible
                              ? isConnectedToSelected
                                ? 0.95
                                : 0.5
                              : 0.12
                          }
                          className="transition-all duration-300"
                        />
                      );
                    })}

                    {/* 繪製節點 (Nodes) */}
                    {nodes.map((node) => {
                      const isSelected = node.id === selectedNodeId;
                      const highlighted = isNodeHighlighted(node);

                      // 一般料理：柔和芥末黃
                      let fill = "#D8B65C";
                      let stroke = "#A8893E";
                      let textFill = "#3F4635";

                      if (node.type === "core") {
                        // 中央椰奶：奶油白＋橄欖綠邊框
                        fill = "#FBF8F1";
                        stroke = "#5F7041";
                        textFill = "#3F4635";
                      } else if (node.type === "spice") {
                        // 香料：鼠尾草綠
                        fill = "#A8B58B";
                        stroke = "#5F7041";
                        textFill = "#3F4635";
                      } else if (node.isTrending) {
                        // 熱門料理：陶紅
                        fill = "#B96752";
                        stroke = "#934D3D";
                      }
                      return (
                        <g
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          style={{
                            opacity: highlighted ? 1 : 0.22,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                          }}
                          className="group"
                        >
                          {/* 選取外光環 */}
                          {isSelected && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={node.radius + 7}
                              fill="none"
                              stroke="#ECC94B"
                              strokeWidth="2.5"
                              strokeDasharray="4 3"
                            />
                          )}

                          {/* 主圓形 */}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.radius}
                            fill={fill}
                            stroke={isSelected ? "#FFFFFF" : stroke}
                            strokeWidth={isSelected ? 3 : 2}
                          />

                          {/* 熱門火焰標記 (Fashion) */}
                          {node.type === "dish" && node.isTrending && (
                            <g
                              transform={`translate(${node.x + node.radius * 0.65}, ${node.y - node.radius * 0.75})`}
                            >
                              <circle
                                r="10"
                                fill="#E05A47"
                                stroke="#14161B"
                                strokeWidth="1.5"
                              />
                              <text
                                textAnchor="middle"
                                dy="3.5"
                                fontSize="10"
                                fill="#FFF"
                                fontWeight="bold"
                              >
                                🔥
                              </text>
                            </g>
                          )}

                          {/* 節點文字 */}
                          <text
                            x={node.x}
                            y={
                              node.type === "core"
                                ? node.y - 2
                                : node.y + node.radius + 16
                            }
                            textAnchor="middle"
                            fill={textFill}
                            fontSize={node.type === "core" ? "13" : "12"}
                            fontWeight="bold"
                          >
                            {node.label}
                          </text>

                          {node.type === "core" && (
                            <text
                              x={node.x}
                              y={node.y + 14}
                              textAnchor="middle"
                              fill="#744210"
                              fontSize="9.5"
                              fontWeight="600"
                            >
                              點擊探索
                            </text>
                          )}

                          {node.type === "dish" && (
                            <text
                              x={node.x}
                              y={node.y + 4}
                              textAnchor="middle"
                              fill="#FFF"
                              fontSize="10"
                              fontWeight="bold"
                            >
                              {node.calories}卡
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* 底部圖譜提示 */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#716F63]">
                  <span>
                    💡 提示：調整上方「Health
                    熱量滑桿」可即時過濾符合飲食控制的料理節點。
                  </span>
                  <button
                    onClick={() => setActiveTab("mascot")}
                    className="text-[#5F7041] hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>找不到想煮的？讓 AI 吉祥物幫你配</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 右側 5 欄：節點深度資訊與實作驗證面板 */}
              <div className="lg:col-span-5 	bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-5 flex flex-col justify-between">
                {selectedNode.type === "dish" ? (
                  <div className="space-y-4">
                    {/* 狀態徽章與標題 */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#5F7041]/10 text-[#5F7041] border border-[#5F7041]/30">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {selectedNode.badge}
                        </span>
                        {selectedNode.isTrending && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E05A47]/20 text-[#B96752] border border-[#E05A47]/40">
                            <Flame className="w-3.5 h-3.5" />
                            社群熱門趨勢
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-[#3F4635]">
                        {selectedNode.label}
                      </h3>
                      <p className="text-xs text-[#716F63] mt-1">
                        提案創作者：{selectedNode.creator} ｜ 預估熱量：
                        {selectedNode.calories} kcal ｜ 耗時：
                        {selectedNode.prepTime}
                      </p>
                    </div>

                    {/* 風味搭配科學/邏輯 */}
                    <div className="bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl p-3.5">
                      <div className="text-xs font-semibold text-[#5F7041] mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>小磨坊風味搭配邏輯</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#716F63] leading-relaxed">
                        {selectedNode.pairingLogic}
                      </p>
                    </div>

                    {/* 所需香料與食材標籤 */}
                    <div>
                      <div className="text-xs font-semibold text-[#716F63] mb-2">
                        使用香辛料與主要食材：
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedNode.spices?.map((sp, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#D69E2E]/20 text-[#5F7041] border border-[#D69E2E]/40"
                          >
                            🌿 {sp}
                          </span>
                        ))}
                        {selectedNode.ingredients?.map((ing, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg text-xs bg-[#E9E4D8] text-[#3F4635]"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 料理步驟 */}
                    <div>
                      <div className="text-xs font-semibold text-[#716F63] mb-2">
                        快速實作步驟：
                      </div>
                      <ol className="space-y-2">
                        {selectedNode.steps?.map((step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F4635]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#E9E4D8] text-[#5F7041] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* 底部實作數據閉環按鈕 (動力 6) */}
                    <div className="pt-3 border-t border-[#D6D0BF] flex items-center gap-3">
                      <button
                        onClick={() => handleCookedIt(selectedNode.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#D69E2E] hover:bg-[#ECC94B] text-[#14161B] font-bold text-xs sm:text-sm transition-all shadow-md"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>我跟做了！({selectedNode.cookedCount})</span>
                      </button>
                      <button
                        onClick={() => handleSaveRecipe(selectedNode.id)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#E9E4D8] hover:bg-[#DDD6C5] text-[#3F4635] font-medium text-xs sm:text-sm border border-[#D6D0BF] transition-all"                      >
                        <Bookmark className="w-4 h-4 text-[#5F7041]" />
                        <span>收藏 ({selectedNode.savedCount})</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* 核心產品或香料節點詳情 */
                  <div className="space-y-4 my-auto">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D69E2E]/20 text-[#5F7041]">
                      <Info className="w-3.5 h-3.5" />
                      {selectedNode.type === "core"
                        ? "核心主題產品"
                        : "協同香辛料節點"}
                    </span>
                    <h3 className="text-2xl font-bold text-[#3F4635]">
                      {selectedNode.label}
                    </h3>
                    <p className="text-sm text-[#716F63] leading-relaxed">
                      {selectedNode.description}
                    </p>
                    <div className="bg-[#E9E4D8] p-4 rounded-xl border border-[#D6D0BF] space-y-2">
                      <div className="text-xs font-semibold text-[#5F7041]">
                        圖譜探索建議：
                      </div>
                      <p className="text-xs text-[#716F63] leading-relaxed">
                        點擊左側圖譜中連接的金色或紅色料理圓點，即可查看完整食譜、熱量標示，以及社群「實際跟做人數」數據！
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            TAB 2: AI 吉祥物人機共創 (八角框架 動力 3：賦予創造力與回饋)
           ============================================================== */}
        {activeTab === "mascot" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 左側 5 欄：AI 吉祥物互動對話區 */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#FBF8F1] to-[#E9E4D8] border border-[#D6D0BF] rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D69E2E]/20 text-[#5F7041] border border-[#D69E2E]/30">
                    八角框架動力 3：賦予創造力與回饋
                  </span>
                  <span className="text-xs text-[#716F63]">AI 料理夥伴</span>
                </div>

                {/* 可愛 SVG 吉祥物：磨坊小精靈 */}
                <div className="flex flex-col items-center text-center pt-2">
                  <div className="w-32 h-32 rounded-full bg-[#E9E4D8] border-2 border-[#D69E2E] flex items-center justify-center shadow-xl shadow-[#D69E2E]/10 relative">
                    <svg viewBox="0 0 120 120" className="w-28 h-28">
                      {/* 廚師帽 */}
                      <path
                        d="M35 42 C25 38, 28 20, 45 22 C50 12, 70 12, 75 22 C92 20, 95 38, 85 42 Z"
                        fill="#F8F5F0"
                      />
                      <rect
                        x="38"
                        y="40"
                        width="44"
                        height="8"
                        rx="3"
                        fill="#D69E2E"
                      />
                      {/* 精靈臉部 (溫暖椰奶與香料色調) */}
                      <circle cx="60" cy="68" r="26" fill="#FBD38D" />
                      {/* 腮紅 */}
                      <circle
                        cx="45"
                        cy="72"
                        r="4"
                        fill="#F687B3"
                        opacity="0.6"
                      />
                      <circle
                        cx="75"
                        cy="72"
                        r="4"
                        fill="#F687B3"
                        opacity="0.6"
                      />
                      {/* 微笑眼睛 */}
                      <path
                        d="M46 63 Q50 58 54 63"
                        fill="none"
                        stroke="#2D3748"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M66 63 Q70 58 74 63"
                        fill="none"
                        stroke="#2D3748"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      {/* 開心嘴巴 */}
                      <path
                        d="M53 74 Q60 82 67 74"
                        fill="none"
                        stroke="#2D3748"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      {/* 手拿小磨坊香料罐 */}
                      <rect
                        x="82"
                        y="72"
                        width="16"
                        height="22"
                        rx="4"
                        fill="#E05A47"
                        stroke="#FFF"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="84"
                        y="68"
                        width="12"
                        height="5"
                        rx="1.5"
                        fill="#D69E2E"
                      />
                    </svg>
                    <span className="absolute -bottom-2 px-3 py-0.5 rounded-full bg-[#D69E2E] text-[#14161B] text-xs font-bold">
                      磨坊小精靈
                    </span>
                  </div>
                </div>

                {/* 即時對話回饋氣泡 */}
                <div className="	bg-[#FBF8F1] border border-[#D69E2E]/40 rounded-2xl p-4 relative shadow-inner">
                  <div className="text-xs font-semibold text-[#5F7041] mb-1.5 flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>小精靈即時靈感回饋：</span>
                  </div>
                  <p className="text-sm text-[#3F4635] leading-relaxed">
                    「{mascotDynamicFeedback}」
                  </p>
                </div>
              </div>

              {/* 成就感提示卡 */}
              <div className="mt-6 bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl p-3.5 text-xs text-[#716F63] space-y-1">
                <div className="font-semibold text-[#3F4635] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#5F7041]" />
                  <span>為什麼採用「AI 給方向、人做決定」？</span>
                </div>
                <p className="leading-relaxed">
                  不給死板的標準答案，而是讓使用者在安全不踩雷的風味框架下自由微調比例，創造「這道菜是我發明的」高度成就感（Hobby）。
                </p>
              </div>
            </div>

            {/* 右側 7 欄：三步驟人機共創工作台 */}
            <div className="lg:col-span-7 bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-6 space-y-6">
              {/* Step 1: 盤點冰箱現有食材 */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-sm font-bold text-[#3F4635] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#D69E2E] text-[#14161B] text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <span>選擇你手邊現有的食材（最多 3 種）＋ 搭配香料</span>
                  </h3>
                  <span className="text-xs text-[#5F7041]">
                    已選 {selectedIngredients.length} / 3 種
                  </span>
                </div>

                {/* 食材標籤池 */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {availableIngredients.map((item) => {
                    const active = selectedIngredients.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => toggleIngredient(item)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                          active
                            ? "bg-[#D69E2E] text-[#14161B] border-[#F6E05E] font-bold"
                            : "bg-[#E9E4D8] text-[#716F63] border-[#2C3342] hover:border-[#4A5568]"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {item}
                      </button>
                    );
                  })}
                </div>

                {/* 自訂輸入冰箱食材 + 選擇小磨坊香料 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <form
                    onSubmit={handleAddCustomIngredient}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={customIngredient}
                      onChange={(e) => setCustomIngredient(e.target.value)}
                      placeholder="輸入其他手邊食材（如：玉米筍）"
                      className="flex-1 bg-[#E9E4D8] border border-[#2C3342] rounded-xl px-3 py-2 text-xs text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 rounded-xl bg-[#272D38] hover:bg-[#323A48] text-xs text-[#5F7041] font-semibold"
                    >
                      加入
                    </button>
                  </form>

                  <div className="flex items-center gap-2 bg-[#E9E4D8] border border-[#2C3342] rounded-xl px-3 py-2">
                    <span className="text-xs text-[#716F63] whitespace-nowrap">
                      搭配香料：
                    </span>
                    <select
                      value={selectedSpice}
                      onChange={(e) => setSelectedSpice(e.target.value)}
                      className="bg-transparent text-xs text-[#5F7041] font-semibold w-full focus:outline-none"
                    >
                      {availableSpices.map((sp) => (
                        <option
                          key={sp}
                          value={sp}
                          className="bg-[#FBF8F1] text-white"
                        >
                          {sp}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 2: AI 生成三種風味方向 */}
              <div>
                <h3 className="text-sm font-bold text-[#3F4635] flex items-center gap-2 mb-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#D69E2E] text-[#14161B] text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <span>選擇 AI 推薦的風味發展路徑</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {aiFlavorPaths.map((path, idx) => {
                    const isSelected = selectedPathIndex === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedPathIndex(idx)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-[#D69E2E]/15 border-[#D69E2E] shadow-md"
                            : "bg-[#E9E4D8] border-[#D6D0BF] hover:border-[#4A5568]"
                        }`}
                      >
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-[#E9E4D8] text-[#5F7041] mb-1.5">
                          {path.tag}
                        </span>
                        <div className="text-xs sm:text-sm font-bold text-[#3F4635] mb-1">
                          {path.title}
                        </div>
                        <p className="text-[11px] 	text-[#716F63] leading-relaxed line-clamp-3">
                          {path.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: 個人化微調滑桿與命名 */}
              <div className="bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl p-4 space-y-4">
                <h3 className="text-sm font-bold text-[#3F4635] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D69E2E] text-[#14161B] text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <span>自由微調風味比例，並為你的原創料理命名！</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#716F63]">🥥 椰奶濃郁度</span>
                      <span className="text-[#5F7041] font-bold">
                        {creaminess}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={creaminess}
                      onChange={(e) => setCreaminess(Number(e.target.value))}
                      className="w-full accent-[#D69E2E]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#716F63]">🌿 香料層次感</span>
                      <span className="text-[#5F7041] font-bold">
                        {spiceLevel}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={spiceLevel}
                      onChange={(e) => setSpiceLevel(Number(e.target.value))}
                      className="w-full accent-[#7D8D58]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#716F63]">⚡ 創意大膽度</span>
                      <span className="text-[#B96752] font-bold">
                        {creativityLevel}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={creativityLevel}
                      onChange={(e) =>
                        setCreativityLevel(Number(e.target.value))
                      }
                      className="w-full accent-[#E05A47]"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <input
                    type="text"
                    value={customCoCreatedName}
                    onChange={(e) => setCustomCoCreatedName(e.target.value)}
                    placeholder={`為料理命名（預設：${activeFlavorPath.defaultName}）`}
                    className="flex-1 bg-[#FBF8F1] border border-[#384050] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                  />
                  <button
                    onClick={handlePublishAiDish}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D69E2E] to-[#E05A47] hover:opacity-95 text-[#14161B] font-bold text-xs sm:text-sm shadow-lg transition-all whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>發布至數位磨坊知識圖譜</span>
                  </button>
                </div>

                {publishSuccessToast && (
                  <div className="p-3 rounded-xl bg-[#5F7041]/10 border border-[#5F7041]/30 text-[#5F7041] text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      發布成功！已為你解鎖「風味實驗家」徽章，正在帶你前往知識圖譜查看新節點...
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            TAB 3: 椰奶黑客松 & 直播試吃 & 數據閉環 (動力 5 & 數據資產)
           ============================================================== */}
        {activeTab === "hackathon" && (
          <div className="space-y-6">
            {/* 頂部：官方直播實測 & 觀眾即時投票互動區 */}
            <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 左側 7 欄：直播畫面模擬與即時投票 */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#E05A47] text-white animate-pulse">
                      <Radio className="w-3.5 h-3.5" />
                      LIVE 直播試吃中
                    </span>
                    <span className="text-xs text-[#716F63] font-medium">
                      小磨坊研發主廚 × 小編：椰奶黑客松人氣作品現場實測！
                    </span>
                  </div>
                  <span className="text-xs text-[#716F63] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#5F7041]" />
                    1,284 人正在觀看
                  </span>
                </div>

                {/* 觀眾投票決定下一道試吃料理 */}
                <div className="bg-[#E9E4D8]/90 border border-[#D6D0BF] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[#5F7041]">
                      🗳️ 觀眾即時互動投票：決定主廚下一道現場試吃挑戰！
                    </span>
                    <span className="text-xs text-[#716F63]">
                      總票數：{totalLiveVotes} 票
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {livePollOptions.map((opt) => {
                      const pct =
                        totalLiveVotes > 0
                          ? Math.round((opt.votes / totalLiveVotes) * 100)
                          : 0;
                      const isVoted = userLiveVotedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => handleLivePollVote(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all relative overflow-hidden ${
                            isVoted
                              ? "border-[#D69E2E] bg-[#D69E2E]/10"
                              : "border-[#D6D0BF] bg-[#FBF8F1] hover:border-[#4A5568]"
                          }`}
                        >
                          {/* 進度條背景 */}
                          <div
                            style={{ width: `${pct}%` }}
                            className="absolute inset-y-0 left-0 bg-[#D69E2E]/20 transition-all duration-500"
                          />
                          <div className="relative flex items-center justify-between text-xs sm:text-sm">
                            <span className="font-medium text-[#3F4635]">
                              {opt.label}{" "}
                              {isVoted && (
                                <span className="text-[#5F7041] font-bold">
                                  (已投票)
                                </span>
                              )}
                            </span>
                            <span className="font-bold text-[#5F7041]">
                              {pct}%
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 右側 5 欄：直播即時聊天室 */}
              <div className="lg:col-span-5 bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl p-4 flex flex-col justify-between h-64 lg:h-auto">
                <div className="text-xs font-bold text-[#3F4635] pb-2 border-b border-[#D6D0BF] flex items-center justify-between">
                  <span>💬 直播間即時彈幕討論</span>
                  <span className="text-[#5F7041]">同儕互動飛輪</span>
                </div>

                <div className="flex-1 overflow-y-auto py-2.5 space-y-2 max-h-40">
                  {liveMessages.map((msg, idx) => (
                    <div key={idx} className="text-xs leading-relaxed">
                      <span
                        className={`font-bold mr-1.5 ${
                          msg.isOfficial ? "text-[#B96752]" : "text-[#5F7041]"
                        }`}
                      >
                        {msg.user}：
                      </span>
                      <span className="	text-[#3F4635]">{msg.text}</span>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendChat}
                  className="flex gap-2 pt-2 border-t border-[#D6D0BF]"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="留言推薦你的椰奶吃法..."
                    className="flex-1 bg-[#FBF8F1] border border-[#D6D0BF] rounded-lg px-3 py-1.5 text-xs text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-lg bg-[#D69E2E] text-[#14161B] hover:bg-[#ECC94B]"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>

            {/* 中段：第一屆小磨坊椰奶黑客松即時熱度排行榜 */}
            <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold 	text-[#5F7041] uppercase tracking-wider">
                    Seasoning Hackathon Leaderboard
                  </span>
                  <h2 className="text-lg font-bold text-[#3F4635]">
                    第一屆「小磨坊椰奶黑客松」即時熱度榜（優勝作品將永久留名知識圖譜）
                  </h2>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-xl bg-[#E9E4D8] border border-[#D6D0BF] text-[#716F63]">
                  本期主題：跨界創意 × Struggle Meal 月底省錢挑戰
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hackathonEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="bg-[#E9E4D8] border border-[#D6D0BF] hover:border-[#D69E2E]/50 rounded-xl p-4 flex flex-col justify-between gap-3 transition-all"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center ${
                              entry.rank === 1
                                ? "bg-[#D69E2E] text-[#14161B]"
                                : entry.rank === 2
                                  ? "bg-[#CBD5E0] text-[#14161B]"
                                  : entry.rank === 3
                                    ? "bg-[#B7791F] text-white"
                                    : "bg-[#E9E4D8] text-[#716F63]"
                            }`}
                          >
                            #{entry.rank}
                          </span>
                          <span className="text-xs font-semibold text-[#5F7041]">
                            {entry.category}
                          </span>
                        </div>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-[#5F7041] border border-emerald-500/30">
                          {entry.status}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-[#3F4635]">
                        {entry.title}
                      </h3>
                      <p className="text-xs text-[#716F63]">
                        創作者：{entry.creator}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {entry.spicesUsed.map((sp, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2 py-0.5 rounded bg-[#E9E4D8] 	text-[#5F7041]"
                          >
                            {sp}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-[#716F63] bg-[#FBF8F1] p-2.5 rounded-lg border border-[#D6D0BF]">
                        {entry.chefComment}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#D6D0BF] flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleHackathonVote(entry.id)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          entry.hasVoted
                            ? "bg-[#E05A47] text-white"
                            : "bg-[#E9E4D8] hover:bg-[#313846] 	text-[#3F4635]"
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>應援投票 ({entry.votes})</span>
                      </button>

                      <button
                        onClick={() => handleHackathonCook(entry.id)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          entry.hasCooked
                            ? "bg-emerald-500 text-[#14161B]"
                            : "bg-[#E9E4D8] hover:bg-[#313846] 	text-[#3F4635]"
                        }`}
                      >
                        <Utensils className="w-3.5 h-3.5" />
                        <span>實際跟做 ({entry.cookedCount})</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 底部：企業後台數據閉環洞察 (點 6：UGC 反哺 R&D 研發決策) */}
            <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-[#5F7041]" />
                <h3 className="text-sm sm:text-base font-bold text-[#3F4635]">
                  企業後台數據閉環洞察（從社群互動指標轉化為小磨坊 R&D
                  新品研發依據）
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-xl p-4">
                  <div className="text-xs text-[#716F63] mb-1">
                    高轉換風味組合洞察
                  </div>
                  <div className="text-lg font-bold text-[#5F7041] mb-1">
                    椰奶 × 五香粉（跟做率 78%）
                  </div>
                  <p className="text-xs text-[#716F63] leading-relaxed">
                    數據顯示年輕族群高度喜愛「台式香料＋南洋椰奶」的跨界吃法，建議研發部門可評估推出
                    <strong>「南洋沙嗲椰香即煮醬」</strong>。
                  </p>
                </div>

                <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-xl p-4">
                  <div className="text-xs text-[#716F63] mb-1">
                    高頻率使用場景突破
                  </div>
                  <div className="text-lg font-bold text-[#5F7041] mb-1">
                    15 分鐘快煮＆租屋電鍋料理
                  </div>
                  <p className="text-xs text-[#716F63] leading-relaxed">
                    Struggle Meal 挑戰帶動小包裝調味料搜尋量提升 2.4
                    倍，建議在賣場「數位磨坊」專區推出
                    <strong>「一人份椰奶＋咖哩隨手包」</strong>。
                  </p>
                </div>

                <div className="bg-[#FBF8F1] border border-[#D6D0BF] rounded-xl p-4">
                  <div className="text-xs text-[#716F63] mb-1">
                    流量沉澱與回購效益
                  </div>
                  <div className="text-lg font-bold text-[#B96752] mb-1">
                    UGC 驗證食譜留存率 +64%
                  </div>
                  <p className="text-xs text-[#716F63] leading-relaxed">
                    標記「官方已試做驗證」與「網友高跟做數」的食譜，其對應調味料導購點擊率為傳統單向廣告影片的
                    3.1 倍。
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ==========================================
          進階玩家模式：新增自創知識圖譜節點 Modal
         ========================================== */}
      {showAddNodeModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FBF8F1] border border-[#384050] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#3F4635] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#5F7041]" />
                <span>進階玩家：新增自創椰奶料理節點</span>
              </h3>
              <button
                onClick={() => setShowAddNodeModal(false)}
                className="text-[#716F63] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateCustomNodeSubmit}
              className="space-y-3.5 text-xs sm:text-sm"
            >
              <div>
                <label className="block text-xs text-[#716F63] mb-1">
                  料理名稱 *
                </label>
                <input
                  type="text"
                  required
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="例如：椰奶黑胡椒牛肉滑蛋飯"
                  className="w-full bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl px-3 py-2 text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#716F63] mb-1">
                    預估熱量 (kcal)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="1200"
                    value={newDishCalories}
                    onChange={(e) => setNewDishCalories(e.target.value)}
                    className="w-full bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl px-3 py-2 text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#716F63] mb-1">
                    搭配小磨坊香料
                  </label>
                  <select
                    value={newDishSpice}
                    onChange={(e) => setNewDishSpice(e.target.value)}
                    className="w-full bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl px-3 py-2 text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                  >
                    {availableSpices.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#716F63] mb-1">
                  風味搭配理由（為何這樣配？）
                </label>
                <textarea
                  rows="2"
                  value={newDishLogic}
                  onChange={(e) => setNewDishLogic(e.target.value)}
                  placeholder="說明椰奶與香料如何互補..."
                  className="w-full bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl px-3 py-2 text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#716F63] mb-1">
                  料理步驟（每行一步）
                </label>
                <textarea
                  rows="3"
                  value={newDishSteps}
                  onChange={(e) => setNewDishSteps(e.target.value)}
                  placeholder="1. 熱鍋爆香香料&#10;2. 加入小磨坊椰奶與主食材煨煮..."
                  className="w-full bg-[#E9E4D8] border border-[#D6D0BF] rounded-xl px-3 py-2 text-[#3F4635] focus:outline-none focus:border-[#D69E2E]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddNodeModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#E9E4D8] text-[#716F63] text-xs font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D69E2E] text-[#14161B] text-xs font-bold"
                >
                  建立節點並連線至圖譜
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
