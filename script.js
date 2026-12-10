
const popup = document.querySelector("#popup")
popup.addEventListener("click", () => {
    const size = Number(prompt("Squares per side? (max 100)"));
    if(isNaN(size) || size < 1 || size > 100) {
        alert("Please enter a number from 1 to 100");
    }
    containerE1.innerHTML = "";
    createDivs(size);
})

const containerE1 = document.querySelector("#container");
function getRandomColor(){
const r = Math.floor(Math.random()* 256);
const g = Math.floor(Math.random()* 256);
const b = Math.floor(Math.random()* 256);
return `rgb(${r}, ${g}, ${b})`;
}

function createDivs(num) {
    for(let i = 0; i < num; i++){
       const card = document.createElement("div");
       card.classList.add("square");
       card.style.width = `${960 / num}px`;
         card.style.height = `${960 / num}px`;

        card.addEventListener("mouseenter", () => {
            card.classList.add("hovered");
            card.style.backgroundColor = getRandomColor();
        });
        card.addEventListener("mouseleave", () => {
            card.classList.remove("hovered");
        });
       containerE1.appendChild(card);
    }
}
createDivs(16);