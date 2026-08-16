javascript
// MENU MOBILE

const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

if (menuButton && menu) {

    menuButton.addEventListener("click", function () {

        menu.classList.toggle("active");

    });

}


// FECHAR MENU AO CLICAR

const links = document.querySelectorAll("#menu a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("active");

    });

});


// ANO DO RODAPÉ

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// ANIMAÇÃO DOS CARDS

const cards = document.querySelectorAll(
    ".card, .project, .technologies div"
);

const observer = new IntersectionObserver(
    function (items) {

        items.forEach(function (item) {

            if (item.isIntersecting) {

                item.target.style.opacity = "1";
                item.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


cards.forEach(function (card) {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "0.6s ease";

    observer.observe(card);

});

