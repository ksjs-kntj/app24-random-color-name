/*---- DOM参照 ---------------------------*/
const resultEl = document.getElementById('result'); // 結果
const btnEl = document.getElementById('btn'); // Pickボタン


/*---- クリックイベント ---------------------------*/
btnEl.addEventListener('click', () => {
  // 色の名前を配列にする
  const colorArrayValue = ["tomato","salmon","gold","khaki","lime","teal","navy","indigo","violet","coral"];

  // ランダムなインデックス番号の整数を作成
  const randomIndexValue = Math.floor(Math.random() * colorArrayValue.length);

  // 配列からランダムな値を取り出す
  const pickColorValue = colorArrayValue[randomIndexValue];

  // 表示する
  resultEl.textContent = pickColorValue;
  document.body.style.backgroundColor = pickColorValue;
});

/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
resultEl => 結果
btnEl => Pickボタン

[処理の途中でだけ使う定数]
colorArrayValue => 色の名前の配列
randomIndexValue => ランダムなインデックス番号の整数
pickColorValue => 配列から取り出したランダムな値
*/
