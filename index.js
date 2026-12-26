

let homeScore = document.querySelector(".home-h3");
let guestScore = document.querySelector(".guest-h3");
let newGamebutton = document.querySelector(".newGamebutton");

function newGame() {
    homeScore.textContent = "0";
    guestScore.textContent = "0";
}

function addHome(num) {
    let total = parseInt(homeScore.textContent) + num;
    homeScore.textContent = total;
    console.log(total)
    highlightLeader()
}

function addGuest(num) {
    let total = parseInt(guestScore.textContent) + num;
    guestScore.textContent = total;
    console.log(total)
    highlightLeader()
}


function highlightLeader() {
    let home = Number(homeScore.textContent);
    let guest = Number(guestScore.textContent);

    homeScore.classList.toggle("leading", home > guest);
    guestScore.classList.toggle("leading", guest > home);
}