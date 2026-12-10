
const popup = document.querySelector("#popup")
popup.addEventListener("click", () => {
    const question = Number(prompt("Number of squares?"));
    console.log("clicked");
    console.log(question);
})

const containerE1 = document.querySelector("#container");

let numOfDivs = 256;
function createDivs(num) {
    for(let i = 0; i < num; i++){
       const card = document.createElement("div");
       card.classList.add("square")

        card.addEventListener("mouseenter", () => {
            card.classList.add("hovered");
            card.style.backgroundColor = "green";
        });
        card.addEventListener("mouseleave", () => {
            card.classList.remove("hovered");
        });
       containerE1.appendChild(card);
    }
}
createDivs(numOfDivs);