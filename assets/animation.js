
const carouselData = [
  {
    img: "./assets/img/carousel-1.png",
    bg: "#8ea812",
    bgtext: "./assets/img/background-text.png",
    title: "Sublime <br/> Lime",
    price: "$78.50"
  },
  {
    img: "./assets/img/carousel-2.png",
    bg: "#e76f51",
    bgtext: "./assets/img/background-text.png",
    title: "Caramel <br/> Crave",
    price: "$70.00"
  },
  {
    img: "./assets/img/carousel-3.png",
    bg: "#5c2814",
    bgtext: "./assets/img/background-text.png",
    title: "Creamy <br/> Coffee",
    price: "$85.00"
  }
];


const carouselImg = document.querySelector(".carousel-img");
const backgroundText = document.querySelector(".background-text");
const title = document.querySelector(".text h1");
const price = document.querySelector(".text span");
const bigPrice = document.querySelector(".price");
const body = document.body;

const leftArrow = document.querySelector(".fa-arrow-left");
const rightArrow = document.querySelector(".fa-arrow-right");


let currentIndex = 0;


function animateElements() {
  carouselImg.classList.remove("animate-top");
  backgroundText.classList.remove("animate-right");
  title.classList.remove("animate-scale");


  void carouselImg.offsetWidth;

  carouselImg.classList.add("animate-top");
  backgroundText.classList.add("animate-right");
  title.classList.add("animate-scale");
}


function updateCarousel(index) {
  const data = carouselData[index];

  
  carouselImg.src = data.img;
  backgroundText.src = data.bgtext;
  title.innerHTML = data.title;
  price.textContent = data.price;
  bigPrice.textContent = data.price;


  body.style.background = data.bg;

  animateElements();
}


rightArrow.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % carouselData.length;
  updateCarousel(currentIndex);
});

leftArrow.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + carouselData.length) % carouselData.length;
  updateCarousel(currentIndex);
});


updateCarousel(currentIndex);
