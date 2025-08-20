# 🎨✨ 024 ランダム色名表示 🌈🎁

ボタンを押すたびに **色の名前** をランダムで表示するミニアプリです。  
オプションで **背景色も同じ色** に変えると楽しい＆達成感UP！😆

---

## 👀 デモの動き
Pick Color 🎁 → `#result` に色名が表示されます。  
（任意）背景色も同時にその色にチェンジ 🎨

---

## 🛠 使用技術
- HTML 📝
- CSS 🎀
- JavaScript ⚡️

---

## 🚀 使い方
1. `index.html` をブラウザで開く  
2. **Pick Color 🎁** ボタンをクリック  
3. 色名が表示されます（任意で背景色も変化）

---

## 💡 学習ポイント
- `addEventListener("click", ...)` のイベント処理
- `Math.random()` × `Math.floor()` でランダムなインデックス
- `textContent` で表示の更新
- （任意）`style.backgroundColor` の DOM 操作

---

## 🧱 命名ルール（020以降共通）
- **〜El**：DOM要素参照（例：`btnEl`, `resultEl`）  
- **〜Value**：処理途中だけ使う値（例：`colorListValue`, `randomIndexValue`, `colorValue`）  
- **〜Core**：アプリの根幹状態（今回なし）  
- **〜Func**：自分で定義した関数（今回の復習では未使用）

---

## 🎨 サンプル色名セット（コピペ素材）
使いたいセットを `colorListValue` に貼り付けて使ってね👇

**基本カラー**  
`["red","blue","green","pink","orange","purple","yellow","black","white","gray"]`

**ちょっとリッチ**  
`["tomato","salmon","gold","khaki","lime","teal","navy","indigo","violet","coral"]`

**パステル寄り**  
`["lavender","thistle","plum","lightpink","lightsalmon","honeydew","mintcream","aliceblue","lemonchiffon"]`

---

## 🧪 発展アイデア（任意）
- 背景色と同時に **文字色** も読みやすい色に切り替える  
  - ヒント: 背景色を `getComputedStyle` で拾う or 明度しきい値で黒/白を出し分け  
- 「重複防止」（直前と同じ色を避ける）  
- 色名の **日本語表示** を併記（`"tomato（トマト）"` など）

---

## 📂 ファイル構成
