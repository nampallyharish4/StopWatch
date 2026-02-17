let milsec = 0;
let sec = 0;
let min = 0;
let timerElem = document.getElementById('time');
let interval = null;
let isTimerStarted = false;

function start() {
  if (isTimerStarted == true) {
    return;
  }
  isTimerStarted = true;
  interval = setInterval(function () {
    milsec += 100;
    if (milsec >= 1000) {
      sec++;
      milsec = 0;
    }
    if (sec >= 60) {
      min++;
      sec = 0;
      milsec = 0;
    }
    let secZero = sec > 9 ? '' : '0';
    let minZero = min > 9 ? '' : '0';
    let time = `${minZero}${min} : ${secZero}${sec} : ${milsec}`;
    timerElem.innerText = time;
  }, 100);
}

function stop() {
  clearInterval(interval);
  isTimerStarted = false;
}

function reset() {
  clearInterval(interval);
  milsec = 0;
  sec = 0;
  min = 0;
  let time = `00 : 00 : 000`;
  timerElem.innerText = time;
  isTimerStarted = false;
}
