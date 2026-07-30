const songs=[

{
title:"All Hit Songs",
artist:"Kishore Kumar",
src:"song1.mp3",
cover:"img1.jpg"
},


];

const audio=document.getElementById("audio");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const cover=document.getElementById("cover");
const playBtn=document.getElementById("play");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");
const playlist=document.getElementById("playlist");
const duration=document.getElementById("duration");
const current=document.getElementById("current");

let songIndex=0;

loadSong(songIndex);

function loadSong(index){

title.innerHTML=songs[index].title;
artist.innerHTML=songs[index].artist;
cover.src=songs[index].cover;
audio.src=songs[index].src;

}

function playPause(){

if(audio.paused){

audio.play();
playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}else{

audio.pause();
playBtn.innerHTML='<i class="fa-solid fa-play"></i>';

}

}

function nextSong(){

songIndex++;

if(songIndex>=songs.length)
songIndex=0;

loadSong(songIndex);
audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}

function prevSong(){

songIndex--;

if(songIndex<0)
songIndex=songs.length-1;

loadSong(songIndex);
audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

current.innerHTML=format(audio.currentTime);

duration.innerHTML=format(audio.duration);

});

progress.addEventListener("input",()=>{

audio.currentTime=progress.value;

});

volume.addEventListener("input",()=>{

audio.volume=volume.value;

});

audio.addEventListener("ended",()=>{

nextSong();

});

function format(time){

if(isNaN(time))
return "0:00";

let min=Math.floor(time/60);

let sec=Math.floor(time%60);

if(sec<10)
sec="0"+sec;

return min+":"+sec;

}

songs.forEach((song,index)=>{

let li=document.createElement("li");

li.innerHTML=song.title+" - "+song.artist;

li.onclick=function(){

songIndex=index;

loadSong(songIndex);

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}

playlist.appendChild(li);

});