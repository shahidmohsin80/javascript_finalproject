// DATA using ARRAYS & OBJECTS
const destinations = [
  { type: "beach", name: "Maldives Beach", country: "Indoneshia", image: "images/beach1.jpg" },
  { type: "beach", name: "Karachi Beach", country: "Pakistan", image: "images/beach2.jpg" },
  { type: "temple", name: "Golden Temple", country: "Indoneshia", image: "images/temple1.jpg" },
  { type: "temple", name: "Sheesh Mehal", country: "Pakistan", image: "images/temple2.jpg" },
  { type: "country", name: "Indoneshia Tour", country: "Indoneshia", image: "images/country1.jpg" },
  { type: "country", name: "Pakistan Tour", country: "Pakistan", image: "images/country2.jpg" }
];

// SHOW BY CATEGORY (Loops + DOM)
function showCategory(category) {
  const output = document.getElementById("output");
  output.innerHTML = "";

  localStorage.setItem("lastCategory", category);

  destinations.forEach(item => {
    if (item.type === category) {
      createCard(item);
    }
  });
}

// FILTER BY COUNTRY
function filterByCountry() {
  const selected = document.getElementById("countrySelect").value;
  const output = document.getElementById("output");
  output.innerHTML = "";

  destinations.forEach(item => {
    if (item.country === selected) {
      createCard(item);
    }
  });
}

// CREATE CARD (DOM manipulation)
function createCard(item) {
  const output = document.getElementById("output");

  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = item.image;

  const title = document.createElement("p");
  title.textContent = item.name;

  card.appendChild(img);
  card.appendChild(title);
  output.appendChild(card);

  // simple animation
  card.style.opacity = 0;
  setTimeout(() => {
    card.style.opacity = 1;
  }, 100);
}

// LOAD LAST SELECTION (localStorage)
window.onload = function () {
  const last = localStorage.getItem("lastCategory");
  if (last) {
    showCategory(last);
  }
};
