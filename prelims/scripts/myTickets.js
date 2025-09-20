let tbody = document.getElementById("tbody");
let modalContent = document.getElementById("modalContent");
let modal = document.getElementById("modal");
let hamburger = document.getElementById("hamburger");
let navMenu = document.getElementById("navMenu");
let isModalOpen = false;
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

function openModal(txt, option, ticketIndex) {
  modal.style.display = "flex";

  // Clear previous content properly
  modalContent.innerHTML = txt;

  // Reset margin styles
  modalContent.style.marginLeft = "0";
  modalContent.children[1]?.style?.removeProperty("margin-left");

  if (option === "ask") {
    modal.children[0].children[2].remove();
    modalContent.style.marginLeft = "20px";

    const yesBtn = document.createElement("button");
    yesBtn.textContent = "Yes";
    yesBtn.style.margin = "20px";
    yesBtn.onclick = () => cancelT(ticketIndex);
    const noBtn = document.createElement("button");
    noBtn.textContent = "No";
    noBtn.style.margin = "20px";
    noBtn.onclick = closeModal;

    modal.children[0].appendChild(yesBtn);
    modal.children[0].appendChild(noBtn);
  } else {
    if (modal.children[0].children[2] && modal.children[0].children[3]) {
      modal.children[0].children[2].remove();
      modal.children[0].children[2].remove();
      const okBtn = document.createElement("button");
      okBtn.textContent = "Ok";
      okBtn.style.margin = "20px";
      okBtn.onclick = closeModal;
      modal.children[0].appendChild(okBtn);
    }
  }

  isModalOpen = true;
}

function closeModal() {
  isModalOpen = false;
  modal.style.display = "none";
}
function cancelT(index) {
  localStorage.removeItem(index);
  window.location.href = window.location.href;
}

function cancelTicket(index) {
  closeModal();
  openModal("Are you sure you want to cancel the ticket?", "ask", index);
}
modal.children[0].style.padding = 0;
modal.children[0].style.paddingTop = "20px";
modal.children[0].children[0].style.marginLeft = "20px";
if (localStorage.length == 0) {
  tbody.innerHTML = `
    <tr>
      <td colspan="6" class="noTickets" style="text-align: center; color: lightgray;">
        No tickets found. <a href="/pages/bookmyticket.html" style="text-decoration:none;color:white;  cursor: url('../images/pointedCursor.png'), auto;">Book one now!</a>
      </td>
    </tr>
  `;
} else {
  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    let data = JSON.parse(localStorage.getItem(key));

    let htmlContent = `<table><tr><td><strong>Name:</strong></td><td>${data.name}</td></tr><tr><td><strong>Email:</strong></td><td>${data.email}</td></tr><tr><td><strong>Age:</strong></td><td>${data.age}</td></tr><tr><td><strong>Gender:</strong></td><td>${data.gender}</td></tr><tr><td><strong>Location:</strong></td><td>${data.departureLocation}</td></tr><tr><td><strong>Arrival Location:</strong></td><td>${data.arrivalLocation}</td></tr><tr><td><strong>Date:</strong></td><td>${data.departureDate}</td></tr><tr><td><strong>Arrival Date:</strong></td><td>${data.arrivalDate}</td></tr><tr><td><strong>Details:</strong></td><td><textarea readonly>${data.additionalDetails}</textarea></td></tr><tr><td><strong>Status:</strong></td><td>Pending...</td></tr><tr><td><strong>Cancel Ticket</strong></td><td><button class=&quot;cancelTicket&quot; onclick=&quot;cancelTicket(${key})&quot;>Cancel Ticket</button></td></tr></table><h3>*Once your ticket gets approved, we will send you mail regarding the payment and other informations`;

    let safeHtmlContent = htmlContent.replace(/'/g, "&#39;");

    tbody.innerHTML += `
      <tr onclick="openModal('${safeHtmlContent}')">
        <td>${data.name}</td>
        <td>${data.email}</td>
   
        <td>${data.departureLocation}</td>
        <td>${data.arrivalLocation}</td>
        <td>${data.departureDate}</td>
        <td>Pending...</td>
      </tr>
    `;
  }
}
