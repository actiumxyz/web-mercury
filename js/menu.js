const menu = document.querySelector('#menu');
const sidebar = document.getElementById('scontent');

var menuopened = false;

menu.addEventListener('click', () => {
    if (!menuopened) {
        sidebar.style.display = "flex";
        menuopened = true;
        return;
    } else {
        sidebar.style.display = "none";
        menuopened = false;
        return;
    }
});

// Send userto homepage when clicking logo
const astlge = document.getElementById("astlge");

astlge.addEventListener('click', () => {
    window.top.location = "./index.html";
})