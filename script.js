const container = document.getElementById("container");
const modal = document.querySelector(".modal");
const failHTML = '<div class="text">Мимо</div>'
const successHTML = '<div class="cake"><img src="assets/cake.png" alt="cake"/><div class="text">Торт</div></div>'

function getUniqueRandomNumbers() {
    let numbers = new Set();
    while (numbers.size < 3) {
        let randomNum = Math.floor(Math.random() * 32) + 1;
        numbers.add(randomNum);
    }
    return Array.from(numbers);
}

const uniqueNumbers = getUniqueRandomNumbers();

container.addEventListener("click", (e) => {
    const target = e.target;
    const parent = e.target.parentElement;
    if (target.tagName.toLowerCase() !== "img") return;
    target.style.display = "none";
    if (uniqueNumbers.includes(Number(e.target.id))) {
        parent.innerHTML = successHTML;
        modal.style.display = "flex";
    } else {
        parent.innerHTML = failHTML;
    }
})

modal.addEventListener("click", () => {
    modal.style.display = "none";
})