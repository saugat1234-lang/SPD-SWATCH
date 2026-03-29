let pictures = [
  "images/home/watch3.jpg",
  "images/home/watch5.jpg",
  "images/home/watch12.jpg",
  "images/home/watch6.webp",
  "images/home/rolex1.webp",
  
];
let headings = [
  "Luxury You Can Wear",
  "Classic Design Modern Precision",
  "Engineered for Excellence",
  "Adventure-Ready",
  "Elegance Redefined ",
];
let texts = [
  " Inspired by the past, crafted for the future",
  "Your time, your legacy",
  "Experience Time Like Never Before",
  " Built to endure, designed to impress",
  " Where sophistication meets performance",
];
let currentIndex = 0;

function next() {
  if (currentIndex < 4) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  let picImg = document.getElementById("pic-img");
  let picHeading = document.getElementById("pic-heading");
  let picText = document.getElementById("pic-text");
  picImg.src = pictures[currentIndex];
  picHeading.innerText = headings[currentIndex];
  picText.innerText = texts[currentIndex];
}
function prev() {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = 4;
  }

  let picImg = document.getElementById("pic-img");
  let picHeading = document.getElementById("pic-heading");
  let picText = document.getElementById("pic-text");
  picImg.src = pictures[currentIndex];
  picHeading.innerText = headings[currentIndex];
  picText.innerText = texts[currentIndex];
}

document
  .getElementById("news-letter")
  .addEventListener("submit", function (event) {

    event.preventDefault();
    let email = document.getElementById("subscribe-email").value;
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email.length == 0) {
      alert("Email field cann't be empty");
    } else if (regex.test(email) == false) {
      alert("It is not valid email");
    } else {
      alert("Thank you for Subscribing!");
    }
  });

function addToCart(){
  
  alert("Dear customer, the item you have selected is added to cart successfully!");
}
  