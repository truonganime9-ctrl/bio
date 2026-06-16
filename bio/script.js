document.addEventListener("DOMContentLoaded", () => {

  // LOADING
  setTimeout(() => {
    const load = document.getElementById("loading");
    if(load) load.style.display = "none";
  }, 1200);

  // CLOCK
  setInterval(() => {
    const time = document.getElementById("time");
    if(time) time.innerText = new Date().toLocaleTimeString();
  }, 1000);

  // TYPING
  const text = "Developer • Gamer • Cute Bio 💗";
  let i = 0;

  function typing(){
    const el = document.getElementById("typing");
    if(!el) return;

    if(i < text.length){
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 70);
    }
  }
  typing();

});

// COPY DISCORD
function copyDiscord(){
  navigator.clipboard.writeText("truongdzz1319");
  alert("Đã copy Discord!");
}

// MUSIC
function toggleMusic(){
  const audio = document.getElementById("audio");
  if(!audio) return;

  if(audio.paused){
    audio.play();
  }else{
    audio.pause();
  }
}

function volume(v){
  const audio = document.getElementById("audio");
  if(audio) audio.volume = v;
}
