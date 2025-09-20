let departureLocationSelector = document.getElementById("departureLocation");
let departureDateSelector = document.getElementById("departureDate");
let arrivalLocationSelector = document.getElementById("destinationLocation");
let etoa = document.getElementById("etoa");
let hamburger = document.getElementById("hamburger");
let navMenu = document.getElementById("navMenu");
let submitButton = document.getElementById("submitButton");
let additionalDetails = document.getElementById("notes");
let arrivalLocation = "";
let departureLocation = "";
let departureDate = "";
let isModalOpen = false;
let name = document.getElementById("name");
let email = document.getElementById("email");
let age = document.getElementById("age");
let agev = 0;
let gender = "";
let etoaVal = "";
let genderSelector = document.getElementById("gender");
let notes = document.getElementById("notes");
let modelContent = document.getElementById("modalContent");
let modal = document.getElementById("modal");

age.addEventListener("input", function () {
  let val = parseInt(age.value);
  age.value = Math.trunc(val);
  if (val < 1) age.value = 1;
  if (val > 199) age.value = 199;
  agev = parseInt(age.value);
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
  }
});

departureDateSelector.addEventListener("change", function () {
  departureDateSelector.style.color = "white";
  let selectedOption = this.options[this.selectedIndex];
  let selectedOptionValue = selectedOption.value;
  departureDate = selectedOptionValue;
  let s1 = selectedOptionValue.split("at");
  const cleanedDate = s1[0].replace(/(\d+)(st|nd|rd|th)/, "$1");
  let dDate = new Date(cleanedDate);
  let arrivalDate = new Date(dDate);
  arrivalDate.setDate(arrivalDate.getDate() + 3);
  const day = arrivalDate.getDate();
  const month = arrivalDate.toLocaleString("default", { month: "long" });
  const year = arrivalDate.getFullYear();

  let suffix = "th";
  if (day % 10 === 1 && day !== 11) suffix = "st";
  else if (day % 10 === 2 && day !== 12) suffix = "nd";
  else if (day % 10 === 3 && day !== 13) suffix = "rd";

  const formattedArrivalDate = `${day}${suffix} ${month}, ${year} at${s1[1]}`;
  etoaVal = formattedArrivalDate;
  etoa.value = formattedArrivalDate;
});
function isEmailValid(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}
function openModal(txt) {
  isModalOpen = true;
  modal.style.display = "flex";
  modelContent.innerText = txt;
}
function closeModal() {
  isModalOpen = false;
  modal.style.display = "none";
}

departureLocationSelector.addEventListener("change", function () {
  departureLocationSelector.style.color = "white";
  let selectedOption = this.options[this.selectedIndex];
  let selectedOptionValue = selectedOption.value;
  departureLocation = selectedOptionValue;
});
arrivalLocationSelector.addEventListener("change", function () {
  arrivalLocationSelector.style.color = "white";
  let selectedOption = this.options[this.selectedIndex];
  let selectedOptionValue = selectedOption.value;
  arrivalLocation = selectedOptionValue;
});
genderSelector.addEventListener("change", function () {
  genderSelector.style.color = "white";
  let selectedOption = this.options[this.selectedIndex];
  let selectedOptionValue = selectedOption.value;
  gender = selectedOptionValue;
});
submitButton.addEventListener("click", function (e) {
  e.preventDefault();
  if (
    name.value &&
    email.value &&
    isEmailValid(email.value) &&
    departureLocation !== "" &&
    departureDate !== "" &&
    arrivalLocation !== "" &&
    agev !== 0 &&
    gender !== ""
  ) {
    let data = {
      name: name.value,
      email: email.value,
      age: agev,
      gender: gender,
      departureLocation: departureLocation,
      departureDate: departureDate,
      arrivalLocation: arrivalLocation,
      arrivalDate: etoaVal,
      additionalDetails: additionalDetails.value,
    };
    let sData = JSON.stringify(data);
    localStorage.setItem(`${localStorage.length}`, sData);
    window.location.href = "/pages/myTickets.html";
  } else {
    if (!name.value && !isModalOpen) {
      openModal("name is required");
      name.classList.add("redPlaceholder");
    }
    if (!email.value && !isModalOpen) {
      openModal("email is required");
      email.classList.add("redPlaceholder");
    }
    if (!age.value && !isModalOpen) {
      openModal("age is required");
      age.classList.add("redPlaceholder");
    }
    if (!genderSelector.value && !isModalOpen) {
      openModal("gender is required");
      genderSelector.style.color = "red";
    }
    if (!isEmailValid(email.value) && !isModalOpen) {
      openModal("email should follow the format john@example.com");
    }

    if (departureLocation == "" && !isModalOpen) {
      openModal("departure location is required");
      departureLocationSelector.style.color = "red";
    }
    if (arrivalLocation == "" && !isModalOpen) {
      openModal("arrival location is required");
      arrivalLocationSelector.style.color = "red";
    }
    if (departureDate == "" && !isModalOpen) {
      openModal("departure date is required");
      departureDateSelector.style.color = "red";
    }
  }
});
