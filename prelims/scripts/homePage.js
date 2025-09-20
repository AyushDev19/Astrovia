let hamburger = document.getElementById("hamburger");
let navMenu = document.getElementById("navMenu");
let linkAboutUs = document.getElementById("linkAboutUs");
let i = document.getElementsByClassName("i")[0];
i.addEventListener("mouseenter", () => {
  linkAboutUs.style.display = "block";
});
i.addEventListener("mouseleave", () => {
  linkAboutUs.style.display = "none";
});
i.addEventListener("click", () => {
  window.location.href = "/pages/about.html";
});
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});
document.addEventListener("click", function (event) {
  const isClickInsideNav = navMenu.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);

  if (
    !isClickInsideNav &&
    !isClickOnHamburger &&
    navMenu.classList.contains("show")
  ) {
    navMenu.classList.remove("show");
  }
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    if (navMenu.classList.contains("show")) {
      navMenu.classList.remove("show");
    }
    navMenu.classList.add("scrolled");
  } else {
    navMenu.classList.remove("scrolled");
  }
});
function bookMyTicket() {
  window.location.href = "/pages/bookmyticket.html";
}
