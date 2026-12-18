const scoreLabel = document.querySelector("#score");
const timeLabel = document.querySelector("#time");
const playArea = document.querySelector("#play-area");
const target = document.querySelector("#target");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start-button");
const replayButton = document.querySelector("#replay-button");

let score = 0;
let timeLeft = 30;
let timerId = null;
let playing = false;

function moveTarget() {
  const maxX = playArea.clientWidth - target.offsetWidth;
  const maxY = playArea.clientHeight - target.offsetHeight;
  target.style.left = `${Math.random() * Math.max(0, maxX)}px`;
  target.style.top = `${Math.random() * Math.max(0, maxY)}px`;
}

function endGame() {
  playing = false;
  window.clearInterval(timerId);
  target.hidden = true;
  message.hidden = false;
  message.querySelector(".message-icon").textContent = "🎉";
  message.querySelector("p").innerHTML = `时间到！你得了 ${score} 分<br><span>再来一局，挑战自己的成绩吧！</span>`;
  startButton.textContent = "开始游戏";
  startButton.disabled = false;
}

function resetGame() {
  window.clearInterval(timerId);
  playing = false;
  score = 0;
  timeLeft = 30;
  scoreLabel.textContent = score;
  timeLabel.textContent = timeLeft;
  target.hidden = true;
  message.hidden = false;
  message.querySelector(".message-icon").textContent = "👆";
  message.querySelector("p").innerHTML = '准备好了吗？<br><span>点击开始，30 秒内尽量多点中圆点！</span>';
  startButton.textContent = "开始游戏";
  startButton.disabled = false;
}

function startGame() {
  score = 0;
  timeLeft = 30;
  playing = true;
  scoreLabel.textContent = score;
  timeLabel.textContent = timeLeft;
  message.hidden = true;
  target.hidden = false;
  startButton.textContent = "游戏进行中…";
  startButton.disabled = true;
  moveTarget();

  timerId = window.setInterval(() => {
    timeLeft -= 1;
    timeLabel.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

target.addEventListener("click", () => {
  if (!playing) return;
  score += 1;
  scoreLabel.textContent = score;
  moveTarget();
});

startButton.addEventListener("click", () => {
  if (!playing) startGame();
});

replayButton.addEventListener("click", resetGame);

