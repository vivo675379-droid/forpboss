// กลีบไฮเดรนเยียโปรย
function createPetal(){
  const petal=document.createElement("img");
  petal.src="petal.png";
  petal.className="petal";
  petal.style.left=Math.random()*100+"vw";
  petal.style.animationDuration=(6+Math.random()*5)+"s";
  document.body.appendChild(petal);
  setTimeout(()=>petal.remove(),11000);
}
setInterval(createPetal,300);

// เล่นเพลงอัตโนมัติหลังแตะจอ
function enableMusic(){
  const audio=document.getElementById("bgm");
  audio.play();
  document.removeEventListener("click",enableMusic);
}
document.addEventListener("click",enableMusic);

// ===== เปลี่ยนหน้า =====
function goPage2(){
  window.location.href = "page2.html";
}

function goPage3(){
  window.location.href = "page3.html";
}
