console.log("Analog clock");
const second = document.querySelector(".second");
const minute = document.querySelector(".minute");
const hour = document.querySelector(".hour");

setInterval(() => {
  let date = new Date();
  let ss = date.getSeconds();
  second.style.transform = `rotate(${ss * 6}deg)`;
  let mm = date.getMinutes();
  minute.style.transform = `rotate(${mm * 6}deg)`;
  let hh = date.getHours();
  hour.style.transform = `rotate(${hh * 30 + mm / 2}deg)`;
}, 1000);
