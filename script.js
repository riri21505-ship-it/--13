"use strict";

// 配列シャッフル
Array.prototype.shuffle = function () {

  let i = this.length;

  while (i) {

    let j = Math.floor(Math.random() * i);

    let t = this[--i];

    this[i] = this[j];

    this[j] = t;

  }

  return this;

};

let timer = NaN;

let flipTimer = NaN;

let score = 0;

let prevCard = null;

let startTime = null;

// 初期化
function init() {

  let table = document.getElementById("table");

  let cards = [];

  // ======================
  // 1～13 を4セット作成
  // ======================

  for (let s = 0; s < 4; s++) {

    for (let i = 1; i <= 13; i++) {

      cards.push(i);

    }

  }

  // シャッフル
  cards.shuffle();

  // ======================
  // 4行 × 13列
  // ======================

  for (let i = 0; i < 4; i++) {

    let tr = document.createElement("tr");

    for (let j = 0; j < 13; j++) {

      let td = document.createElement("td");

      td.className = "card back";

      td.number = cards[i * 13 + j];

      td.onclick = flip;

      tr.appendChild(td);

    }

    table.appendChild(tr);

  }

  startTime = new Date();

  timer = setInterval(tick, 1000);

}

// 経過時間
function tick() {

  let now = new Date();

  let elapsed =
    Math.floor(
      (now.getTime() - startTime.getTime()) / 1000
    );

  document.getElementById("time").textContent = elapsed;

}

// カードをめくる
function flip(e) {

  let src = e.target;

  // めくれない条件
  if (flipTimer || src.textContent != "") {

    return;

  }

  let num = src.number;

  src.className = "card";

  src.textContent = num;

  // 1枚目
  if (prevCard == null) {

    prevCard = src;

    return;

  }

  // ======================
  // 一致判定
  // ======================

  if (prevCard.number == num) {

    score++;

    // 26ペア完成
    if (score == 26) {

      clearInterval(timer);

      alert("クリア！");

    }

    prevCard = null;

    clearTimeout(flipTimer);

  } else {

    // 不一致なら1秒後に戻す
    flipTimer = setTimeout(function () {

      src.className = "card back";

      src.textContent = "";

      prevCard.className = "card back";

      prevCard.textContent = "";

      prevCard = null;

      flipTimer = NaN;

    }, 1000);

  }

}