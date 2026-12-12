import * as MascotReact from "react";

const STORAGE_KEY = "tomax-mascot-dishes-v1";
const DEFAULT_INGREDIENTS = ["雞肉", "豆腐", "菇類", "馬鈴薯", "花椰菜", "玉米筍"];
const DEFAULT_SPICES = ["咖哩粉", "黑胡椒", "義式香料"];

// onShare(dish)：接上你現有的投稿／addNodeToGraph 流程。
// 成功時 resolve；失敗時 throw Error。元件不會切換分頁。
export default function MascotWorkshop({
  availableIngredients = DEFAULT_INGREDIENTS,
  availableSpices = DEFAULT_SPICES,
  onShare,
}) {
  const [selectedIngredients, setSelectedIngredients] = MascotReact.useState([]);
  const [customIngredient, setCustomIngredient] = MascotReact.useState("");
  const [selectedSpice, setSelectedSpice] = MascotReact.useState(availableSpices[0] || "");
  const [recommendation, setRecommendation] = MascotReact.useState(null);
  const [selectedPathIndex, setSelectedPathIndex] = MascotReact.useState(null);
  const [creaminess, setCreaminess] = MascotReact.useState(1);
  const [spiceLevel, setSpiceLevel] = MascotReact.useState(1);
  const [heatLevel, setHeatLevel] = MascotReact.useState(0);
  const [customCoCreatedName, setCustomCoCreatedName] = MascotReact.useState("");
  const [notice, setNotice] = MascotReact.useState("");
  const [error, setError] = MascotReact.useState("");
  const [savedKey, setSavedKey] = MascotReact.useState("");
  const [sharedKeys, setSharedKeys] = MascotReact.useState([]);
  const [isSharing, setIsSharing] = MascotReact.useState(false);
  const shareLock = MascotReact.useRef(false);
  const shareIds = MascotReact.useRef(new Map());
  const sliderPrefix = MascotReact.useId();

  const ingredientPool = [...new Set([...availableIngredients, ...selectedIngredients])];
  const inputKey = JSON.stringify([selectedIngredients, selectedSpice]);
  const aiFlavorPaths = recommendation?.inputKey === inputKey ? recommendation.paths : [];
  const activeFlavorPath = selectedPathIndex === null ? null : aiFlavorPaths[selectedPathIndex];
  const richnessLabels = ["清爽", "適中", "濃郁"];
  const spiceLabels = ["淡雅", "適中", "濃厚"];
  const heatLabels = ["不辣", "微辣", "中辣", "重辣"];
  const coconutMl = [60, 120, 180][creaminess];
  const brothMl = 300 - coconutMl;
  const spiceTsp = [0.5, 1, 1.5][spiceLevel];
  const chiliTsp = [0, 0.25, 0.5, 1][heatLevel];

  function clearMessages() {
    setNotice("");
    setError("");
  }

  function invalidateRecommendations() {
    setRecommendation(null);
    setSelectedPathIndex(null);
    setCustomCoCreatedName("");
    setError("");
    setNotice("食材或香料已更新，請重新讓小精靈找靈感。");
  }

  function toggleIngredient(item) {
    if (isSharing) return;
    if (!selectedIngredients.includes(item) && selectedIngredients.length >= 3) {
      setError("最多選擇 3 種食材，請先取消其中一種。");
      return;
    }
    setSelectedIngredients((items) => items.includes(item)
      ? items.filter((value) => value !== item) : [...items, item]);
    invalidateRecommendations();
  }

  function handleAddCustomIngredient(event) {
    event.preventDefault();
    const item = customIngredient.trim();
    if (!item || isSharing) return;
    if (selectedIngredients.includes(item)) {
      setError("這個食材已經選好了。");
      return;
    }
    if (selectedIngredients.length >= 3) {
      setError("最多選擇 3 種食材，請先取消其中一種。");
      return;
    }
    toggleIngredient(item);
    setCustomIngredient("");
  }

  function generateRecommendations() {
    if (!selectedIngredients.length || !selectedSpice || isSharing) return;
    const title = selectedIngredients.join("、");
    const baseIngredients = selectedIngredients.map((name) => ({ name, amount: "100 g" }));
    // 這裡目前用本地規則產生三種方向，沒有呼叫生成式 AI API。
    // 日後可替換為 API 結果，保留 title、desc、ingredients、steps 欄位即可。
    const paths = [
      {
        id: "soup", title: `${selectedSpice}椰香湯`,
        desc: `把${title}煮成溫潤湯品，適合搭配白飯。`,
        ingredients: baseIngredients,
        steps: ["食材洗淨、切成適口大小；生熟食分開處理。", "加入湯底與食材，煮至各項食材全熟。", "加入椰奶與香料，小火煮勻，依口味加鹽。"],
      },
      {
        id: "stew", title: `${selectedSpice}椰奶燴煮`,
        desc: `讓${title}裹上醬汁，做成一盤暖心主菜。`,
        ingredients: [...baseIngredients, { name: "食用油", amount: "1 茶匙" }],
        steps: ["食材洗淨切塊，鍋中加油，將適合拌炒的食材炒香。", "加入湯底，放入其餘食材，燴煮至全部熟透。", "加入椰奶與香料，小火煮勻，再略收汁至喜歡的濃度。"],
      },
      {
        id: "noodles", title: `${selectedSpice}椰香湯麵`,
        desc: `讓${title}搭配麵條，一鍋完成簡單的一餐。`,
        ingredients: [...baseIngredients, { name: "麵條", amount: "1 人份（依包裝標示）" }],
        steps: ["食材洗淨切塊；麵條依包裝說明另煮備用。", "湯底與食材一起煮至全熟，再加入椰奶與香料。", "放入煮好的麵條，小火拌勻並加鹽調味。"],
      },
    ];
    setRecommendation({ inputKey, paths });
    setSelectedPathIndex(null);
    setCustomCoCreatedName("");
    clearMessages();
  }

  const adjustedIngredients = activeFlavorPath ? [
    ...activeFlavorPath.ingredients,
    { name: "椰奶", amount: `${coconutMl} ml` },
    { name: "水或無鹽湯底", amount: `${brothMl} ml` },
    { name: selectedSpice, amount: `${spiceTsp} 茶匙` },
    ...(heatLevel ? [{ name: "純辣椒粉（另加）", amount: `${chiliTsp} 茶匙` }] : []),
    { name: "鹽", amount: "少許，最後試味再加" },
  ] : [];
  const adjustedSteps = activeFlavorPath ? activeFlavorPath.steps.map((step, index) => {
    if (index === 1) return `${step} 湯底先使用 ${brothMl} ml，烹調中不足可另補水。`;
    if (index === 2) return `${step} 椰奶使用 ${coconutMl} ml、香料 ${spiceTsp} 茶匙；${heatLevel ? `另加純辣椒粉 ${chiliTsp} 茶匙，先少量試味。` : "不另外加辣椒粉。"}`;
    return step;
  }) : [];
  const mascotDynamicFeedback = activeFlavorPath
    ? `${creaminess === 0 ? "想要清爽一點，可以減少椰奶、增加湯底，保留香料的香氣。" : creaminess === 2 ? "增加椰奶，讓口感更濃郁；加入後以小火煮勻。" : "椰奶與湯底比例適中，保留溫潤口感。"} 香料建議 ${spiceTsp} 茶匙，${heatLevel ? `另外加 ${chiliTsp} 茶匙辣椒粉，先少量試味。` : "不另外加辣椒粉；若選用香料本身含辣，成品仍可能帶辣。"}`
    : "先選一個料理方向，再一起調整成喜歡的味道。";
  const dish = activeFlavorPath ? {
    title: customCoCreatedName.trim() || activeFlavorPath.title,
    direction: activeFlavorPath.id,
    description: activeFlavorPath.desc,
    servings: "約 1–2 人份",
    selectedIngredients: [...selectedIngredients],
    selectedSpice,
    ingredients: adjustedIngredients,
    steps: adjustedSteps,
    flavor: { creaminess, spiceLevel, heatLevel },
  } : null;
  const dishKey = dish ? JSON.stringify(dish) : "";
  const isShared = sharedKeys.includes(dishKey);

  function saveDish() {
    if (!dish) return;
    clearMessages();
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(stored)) throw new Error("儲存資料格式不正確");
      const existing = stored.find((item) => item.contentKey === dishKey);
      if (!existing) {
        stored.push({ ...dish, id: globalThis.crypto?.randomUUID?.() || `dish-${Date.now()}`, contentKey: dishKey, savedAt: new Date().toISOString() });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      }
      setSavedKey(dishKey);
      setNotice("已儲存我的料理！作品保存在這個瀏覽器，可繼續調整。");
    } catch {
      setError("儲存失敗，請確認瀏覽器允許儲存資料且空間足夠，再試一次。");
    }
  }

  async function shareDish() {
    if (!dish || !onShare || isShared || shareLock.current) return;
    shareLock.current = true;
    setIsSharing(true);
    clearMessages();
    const submissionKey = dishKey;
    if (!shareIds.current.has(submissionKey)) {
      shareIds.current.set(submissionKey, globalThis.crypto?.randomUUID?.() || `share-${Date.now()}`);
    }
    try {
      const result = await onShare({ ...dish, submissionId: shareIds.current.get(submissionKey) });
      if (result === false || result?.success === false) throw new Error("投稿未成功");
      setSharedKeys((keys) => [...keys, submissionKey]);
      setNotice("已送出分享！你可以留在這裡繼續調整料理。");
    } catch {
      setError("分享未確認成功，請稍後重試；目前的料理仍保留在頁面上。");
    } finally {
      shareLock.current = false;
      setIsSharing(false);
    }
  }

  const panel = "rounded-2xl border border-[#D6D0BF] bg-[#FBF8F1] p-5 sm:p-6";
  const field = "min-w-0 rounded-xl border border-[#D6D0BF] bg-white/70 px-3 py-2.5 text-sm outline-none focus:border-[#7D8D58]";
  const button = "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="space-y-5 text-[#3F4635]">
      <section className={panel} aria-label="選擇食材與香料">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold">1. 選擇食材，讓小精靈找靈感</h3>
          <span className="text-xs text-[#716F63]">已選 {selectedIngredients.length} / 3 種</span>
        </div>
        <fieldset disabled={isSharing} className="min-w-0 space-y-4 disabled:opacity-60">
          <legend className="sr-only">選擇最多三種食材</legend>
          <div className="flex flex-wrap gap-2">
            {ingredientPool.map((item) => {
              const active = selectedIngredients.includes(item);
              return <button key={item} type="button" aria-pressed={active} onClick={() => toggleIngredient(item)}
                className={`rounded-xl border px-3 py-2 text-sm ${active ? "border-[#5F7041] bg-[#5F7041] text-white" : "border-[#D6D0BF] bg-[#F0EDE4] text-[#626B51] hover:bg-[#E4E9D8]"}`}>
                {active ? "✓ " : "+ "}{item}
              </button>;
            })}
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <form onSubmit={handleAddCustomIngredient} className="flex min-w-0 gap-2">
              <input aria-label="自訂食材" maxLength={30} value={customIngredient} onChange={(event) => setCustomIngredient(event.target.value)} placeholder="其他食材，例如：玉米筍" className={`${field} flex-1`} />
              <button type="submit" disabled={!customIngredient.trim()} className={`${button} bg-[#E4E9D8] text-[#4D5D34] hover:bg-[#D7DFC8]`}>加入</button>
            </form>
            <label className="flex min-w-0 items-center gap-2 text-sm">
              <span className="shrink-0">搭配香料</span>
              <select value={selectedSpice} onChange={(event) => { setSelectedSpice(event.target.value); invalidateRecommendations(); }} className={`${field} w-full`}>
                {!availableSpices.length && <option value="">請先提供香料選項</option>}
                {availableSpices.map((spice) => <option key={spice} value={spice}>{spice}</option>)}
              </select>
            </label>
            <button type="button" disabled={!selectedIngredients.length || !selectedSpice} onClick={generateRecommendations} className={`${button} bg-[#5F7041] text-white hover:bg-[#4D5D34] md:col-span-2 xl:col-span-1`}>讓小精靈找靈感</button>
          </div>
        </fieldset>
      </section>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <section className={`${panel} lg:col-span-5`}>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#D6D0BF] bg-[#F4E7CC]">
              <svg viewBox="0 0 120 120" className="h-20 w-20" role="img" aria-label="磨坊小精靈">
                <path d="M35 42 C25 38 28 20 45 22 C50 12 70 12 75 22 C92 20 95 38 85 42Z" fill="#FFFDF7" />
                <rect x="38" y="40" width="44" height="8" rx="3" fill="#D69E2E" />
                <circle cx="60" cy="74" r="26" fill="#FBD38D" />
                <circle cx="44" cy="77" r="4" fill="#EFAD9B" /><circle cx="76" cy="77" r="4" fill="#EFAD9B" />
                <path d="M45 69 Q50 63 55 69 M65 69 Q70 63 75 69 M53 80 Q60 88 67 80" fill="none" stroke="#65503C" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div><h3 className="font-bold">2. 小精靈的料理靈感</h3><p className="mt-1 text-xs text-[#716F63]">挑一個方向，再調成你的味道。</p></div>
          </div>
          <p className="mb-4 rounded-xl bg-[#EAF0DF] p-3 text-sm leading-relaxed text-[#5F7041]">{!aiFlavorPaths.length ? "選好食材，讓小精靈幫你找靈感。" : "幫你準備了三個方向，選一個開始吧！"}</p>
          <div className="space-y-3">
            {aiFlavorPaths.map((path, index) => {
              const active = selectedPathIndex === index;
              return <article key={path.id} className={`rounded-xl border p-4 ${active ? "border-[#7D8D58] bg-[#EDF1E4]" : "border-[#D6D0BF] bg-white/50"}`}>
                <h4 className="text-sm font-bold">{path.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#716F63]">{path.desc}</p>
                <button type="button" disabled={isSharing} aria-pressed={active} onClick={() => { setSelectedPathIndex(index); setCustomCoCreatedName(""); clearMessages(); }} className={`${button} mt-3 w-full ${active ? "bg-[#5F7041] text-white" : "bg-[#E9E4D8] text-[#5F7041] hover:bg-[#DEE5CF]"}`}>{active ? "✓ 已選擇" : "選這個方向"}</button>
              </article>;
            })}
          </div>
        </section>

        <section className={`${panel} lg:col-span-7`} aria-label="料理調整工作台">
          <h3 className="mb-4 font-bold">3. 調整你的料理</h3>
          {!activeFlavorPath ? <div className="rounded-xl border border-dashed border-[#D6D0BF] px-5 py-14 text-center text-sm text-[#716F63]">先從左側選一個料理方向<span className="mt-1 block text-xs lg:hidden">手機版請從上方推薦卡選擇</span></div> : (
            <div className="space-y-5">
              <div><h4 className="text-xl font-bold">{dish.title}</h4><p className="mt-1 text-xs text-[#716F63]">約 1–2 人份・額外需要的椰奶與湯底列於下方</p></div>
              <div><h5 className="mb-2 text-sm font-bold">食材與建議用量</h5><ul className="divide-y divide-[#D6D0BF]/60 rounded-xl bg-[#F0EDE4] px-4">
                {adjustedIngredients.map((item, index) => <li key={`${item.name}-${index}`} className="flex justify-between gap-4 py-2 text-sm"><span>{item.name}</span><span className="text-right font-semibold text-[#5F7041]">{item.amount}</span></li>)}
              </ul></div>
              <div><h5 className="mb-2 text-sm font-bold">三步驟完成料理</h5><ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">{adjustedSteps.map((step, index) => <li key={index}>{step}</li>)}</ol></div>
              <fieldset disabled={isSharing} className="min-w-0 space-y-4 rounded-xl bg-[#F0EDE4] p-4 disabled:opacity-60">
                <legend className="px-1 text-sm font-bold">風味調整</legend>
                {[
                  { id: "richness", label: "濃郁程度", value: creaminess, set: setCreaminess, labels: richnessLabels },
                  { id: "spice", label: "香料強度", value: spiceLevel, set: setSpiceLevel, labels: spiceLabels },
                  { id: "heat", label: "辣度", value: heatLevel, set: setHeatLevel, labels: heatLabels },
                ].map((slider) => <div key={slider.id}>
                  <label htmlFor={`${sliderPrefix}-${slider.id}`} className="mb-1 flex justify-between text-sm"><span>{slider.label}</span><span className="font-semibold text-[#5F7041]">{slider.labels[slider.value]}</span></label>
                  <input id={`${sliderPrefix}-${slider.id}`} type="range" aria-valuetext={slider.labels[slider.value]} min="0" max={slider.labels.length - 1} step="1" value={slider.value} onChange={(event) => { slider.set(Number(event.target.value)); clearMessages(); }} className="w-full accent-[#7D8D58]" />
                  <div className="flex justify-between text-[11px] text-[#716F63]">{slider.labels.map((label) => <span key={label}>{label}</span>)}</div>
                </div>)}
              </fieldset>
              <div className="rounded-xl border border-[#CCD7B7] bg-[#EAF0DF] p-4 text-sm leading-relaxed text-[#4D5D34]"><p className="mb-1 font-bold">小精靈即時回饋</p><p>{mascotDynamicFeedback}</p></div>
              <label className="block text-sm font-bold">為料理命名<input disabled={isSharing} maxLength={60} value={customCoCreatedName} onChange={(event) => { setCustomCoCreatedName(event.target.value); clearMessages(); }} placeholder={activeFlavorPath.title} className={`${field} mt-2 w-full font-normal`} /></label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="button" disabled={isSharing} onClick={saveDish} className={`${button} flex-1 bg-[#5F7041] text-white hover:bg-[#4D5D34]`}>{savedKey === dishKey ? "✓ 已儲存我的料理" : "儲存我的料理"}</button>
                <button type="button" disabled={!onShare || isSharing || isShared} onClick={shareDish} className={`${button} flex-1 bg-[#E5C681] text-[#59472A] hover:bg-[#DCB967]`}>{isSharing ? "送出中…" : isShared ? "✓ 已送出" : "分享作品"}</button>
              </div>
              {!onShare && <p className="text-xs text-[#716F63]">分享功能尚未啟用，目前可以先儲存料理。</p>}
            </div>
          )}
        </section>
      </div>
      {notice && <p role="status" className="rounded-xl border border-[#CCD7B7] bg-[#EAF0DF] p-3 text-sm text-[#4D5D34]">{notice}</p>}
      {error && <p role="alert" className="rounded-xl border border-[#E4BDB0] bg-[#F9EDE7] p-3 text-sm text-[#9A4D3A]">{error}</p>}
    </div>
  );
}
