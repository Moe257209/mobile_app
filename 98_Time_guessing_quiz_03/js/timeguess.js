"use strict";

const timer = document.getElementById("timer");
const btn_start = document.getElementById("btn_start");
const btn_stop = document.getElementById("btn_stop");
const btn_reset = document.getElementById("btn_reset");
let click_sound1 = new Audio("./sound/reset.mp3");
let click_sound2 = new Audio("./sound/start.mp3");
let click_sound3 = new Audio("./sound/stop1.mp3");
let click_sound4 = new Audio("./sound/stop2.mp3");
let startTime; // Startボタンクリック時の時刻
let timeoutId; // ID
let stopTime = 0; // Stopまでの経過時間

// ボタンを"初期"状態とする
setButtonStateInitial();

////////////////////////
// Startボタンクリック
////////////////////////
btn_start.addEventListener(
  "click",
  function () {
    // ボタンをタイマー"動作中"状態とする

    click_sound2.currentTime = 0;
    click_sound2.play();
    setButtonStateRunning();
    startTime = Date.now();
    countUp();
  },
  false
);

////////////////////////
// Stopボタンクリック
////////////////////////
btn_stop.addEventListener(
  "click",
  function () {
    // タイマーを"停止中"状態とする

    setButtonStateStopped();
    clearTimeout(timeoutId); //setTimeout()でセットしたタイマーを解除する際に使用
    stopTime = Date.now() - startTime;
    if (stopTime >= 10000 && stopTime < 11000) {
      click_sound4.currentTime = 0;
      click_sound4.play();
      document.body.classList.add("fireworks");
    } else {
      click_sound3.currentTime = 0;
      click_sound3.play();
      document.body.classList.remove("fireworks");
    }
  },
  false
);

////////////////////////
// Resetボタンクリック
////////////////////////
btn_reset.addEventListener(
  "click",
  function () {
    // ボタンを"初期"状態とする
    click_sound1.currentTime = 0;
    click_sound1.play();
    clearTimeout(timeoutId);
    startTime = 0;
    stopTime = 0;
    timer.textContent = "00:00.000";
    document.body.classList.remove("fireworks");
    setButtonStateInitial();
  },
  false
);

function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);
  /* padStart()で２桁固定表示とする */
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  /* 描画 */
  timer.textContent = `${m}:${s}.${ms}`;

  timeoutId = setTimeout(() => {
    //再帰呼び出し
    countUp();
  }, 10);
}

// 初期 または Reset後
function setButtonStateInitial() {
  btn_start.classList.remove("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.add("js-inactive");
  btn_start.classList.remove("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー動作中
function setButtonStateRunning() {
  timer.classList.add("timer-fontColor_hidden"); //時間を見えなくする
  btn_start.classList.add("js-inactive"); // 非活性
  btn_stop.classList.remove("js-inactive"); // 活性
  btn_reset.classList.add("js-inactive"); // 非活性
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.remove("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

// 状態:タイマー停止中
function setButtonStateStopped() {
  timer.classList.remove("timer-fontColor_hidden"); //時間を見えるようにする
  timer.classList.add(".timer_appear"); //時間をゆっくり表示
  btn_start.classList.add("js-inactive"); // 活性
  btn_stop.classList.add("js-inactive"); // 非活性
  btn_reset.classList.remove("js-inactive"); // 活性
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.remove("js-unclickable");
}
