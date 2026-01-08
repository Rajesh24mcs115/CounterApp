
let disp = document.getElementById("num");
const dcrbtn = document.querySelector(".dcr");
console.log(dcrbtn);


dcrbtn.addEventListener ("click", () => {
    if(disp.value > 0)
    disp.value = Number(disp.value) - 1;
});

const incrbtn = document.querySelector(".incr")
    incrbtn.addEventListener("click", () => {
    disp.value = Number(disp.value) + 1;
});

let rstbtn = document.querySelector(".rst")
    rstbtn.addEventListener("click", ()=>{
    disp.value = 0;
})

/* for (var i = 0; i < 3; i++) {
            setTimeout(() => console.log(i), 1);
         }*/