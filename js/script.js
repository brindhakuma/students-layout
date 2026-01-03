const light = document.getElementById("taunt")
const dark = document.getElementById("rare")
light.addEventListener("click",function(){
   if(dark.style.display === "block"){
        dark.style.display = "none";
   }else{
        dark.style.display = "block";
   }
})


const here = document.getElementById("fault")
    const what = document.getElementById("brain")
        here.addEventListener("click",function(){
            if (what.style.display === "block"){
                what.style.display = "none";
            }else{
                what.style.display = "block";
            }
})

const loot = document.getElementById("brain");
    isFar = true;
    setInterval(()=>{
        if(isFar){
            loot.classList.add("sky");
            loot.classList.remove("cow");
        }else{
            loot.classList.add("cow");
            loot.classList.remove("sky");
        }
        isFar = !isFar;
    },1000);