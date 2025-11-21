let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let second = document.getElementById("second");
function displayTime(){
    let date = new Date();
    let hh = date.getHours()*30;
    let mm = date.getMinutes()*6;
    let ss = date.getSeconds()*6;

    hour.style.transform = `rotateZ(${hh+(mm/12)}deg)`;
    minute.style.transform = `rotateZ(${mm}deg)`;
    second.style.transform = `rotateZ(${ss}deg)`;
}
setInterval(displayTime,1000);
displayTime();
