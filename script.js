const roles = [
    "AI/ML Enthusiast",
    "Java Developer",
    "Problem Solver",
    "Building TITAN RAIL"
];

let index = 0;

const roleText = document.getElementById("hero-role-text");

function changeRole() {
    roleText.textContent = roles[index];

    index = (index + 1) % roles.length;
}

changeRole();

setInterval(changeRole, 2000);