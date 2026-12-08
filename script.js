const msgBtn = document.getElementById("msgBtn");
const offerText = document.getElementById("offerText");

msgBtn.addEventListener("click", function () {
  offerText.textContent = "Green Offer: Free Matcha Drink with any food item above Rs. 500!";
  offerText.style.color = "#2d6a4f";
  offerText.style.fontWeight = "bold";
});

const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const note = document.getElementById("note").value.trim();

  if (name === "" || email === "" || note === "") {
    formResult.textContent = "Please fill in all fields.";
    formResult.style.color = "#d90429";
    return;
  }

  formResult.textContent = "Thank you " + name + "! We received your message.";
  formResult.style.color = "#2d6a4f";
  contactForm.reset();
});