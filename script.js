// loader
window.addEventListener("load",()=>{
  document.querySelector(".loader").style.display="none";
});

// typing
const text = [
  "Roblox Developer",
  "Frontend Developer",
  "AI Explorer"
];

let i=0,j=0,del=false;

function type(){
  const el=document.querySelector(".typing");
  const word=text[i];

  el.textContent=word.substring(0,j);

  if(!del){
    j++;
    if(j>word.length){
      del=true;
      setTimeout(type,1000);
      return;
    }
  }else{
    j--;
    if(j===0){
      del=false;
      i=(i+1)%text.length;
    }
  }

  setTimeout(type,del?50:120);
}
type();

// cursor
const c=document.querySelector(".cursor");
const b=document.querySelector(".cursor-blur");

document.addEventListener("mousemove",(e)=>{
  c.style.left=e.clientX+"px";
  c.style.top=e.clientY+"px";

  b.style.left=e.clientX+"px";
  b.style.top=e.clientY+"px";
});