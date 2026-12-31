console.log("Welcom to Spotify")

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio("1.mp3");
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');

let songs =[
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    {songName:"Tera-Hone-laga-hoon", filePath:"song/1.mp3", coverPath: "covers/1.jpg"},
    
]
       
// Handle playpause click
masterPlay.addEventListener('click', ()=>{
    if (audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
    }
})

// Listen to Events
document.addEventListener('timeupdate', ()=> {
    consolelog('timeupdate');
})