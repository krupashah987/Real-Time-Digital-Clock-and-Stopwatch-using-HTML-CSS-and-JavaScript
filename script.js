// DIGITAL CLOCK

function updateClock(){

let now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

hours = hours < 10 ? "0"+hours : hours;
minutes = minutes < 10 ? "0"+minutes : minutes;
seconds = seconds < 10 ? "0"+seconds : seconds;

document.getElementById("clock").innerHTML =
hours + ":" + minutes + ":" + seconds;

}

setInterval(updateClock,1000);


// STOPWATCH

let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function stopwatchUpdate(){

seconds++;

if(seconds == 60){
seconds = 0;
minutes++;
}

if(minutes == 60){
minutes = 0;
hours++;
}

let h = hours < 10 ? "0"+hours : hours;
let m = minutes < 10 ? "0"+minutes : minutes;
let s = seconds < 10 ? "0"+seconds : seconds;

document.getElementById("stopwatch").innerHTML =
h + ":" + m + ":" + s;

}

function start(){
if(timer !== null){
clearInterval(timer);
}

timer = setInterval(stopwatchUpdate,1000);
}

function stop(){
clearInterval(timer);
}

function reset(){
clearInterval(timer);
seconds = 0;
minutes = 0;
hours = 0;
document.getElementById("stopwatch").innerHTML = "00:00:00";
}