console.log("Welcome to Spotify");
let songIndex=0;
let audioElement= new Audio('1.mp3');
let masterplay = document.getElementById('masterPlay');
let myProgessBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');

let songs=[
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
  {songName:"Salam-e-Ishq", filePath:"song/1.mp3", coverPath:"covers1/.jpg"},
]

masterplay.addEventListener('click',()=>{
  if(audioElement.paused || audioElement.currentTime<=0){
    audioElement.play();
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
    gif.style.opacity=1;
  }
  else{
    audioElement.pause();
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
    gif.style.opacity=1;
 }
})
audioElement.addEventListener('timeupdate',()=>{
  console.log('timeupdate');
  progress= parseInt(audioElement.currentTime/audioElement.duration)*100);
  console.log(progress);
  myProgessBar.value=progress;
})