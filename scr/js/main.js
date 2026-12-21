const track = document.querySelector(".happy-blocks");
const prev = document.querySelector(".happy-our__btn");
const next =
  document.querySelector(".happy-our__next") ||
  document.querySelector(".happy-our__bnt");

let index = 0;

if (track && prev && next) {
  next.addEventListener("click", () => {
    index++;
    if (index >= 5) {
      index = 0;
    }
    track.style.transform = "translateX(-" + index * 450 + "px)";
  });

  prev.addEventListener("click", () => {
    index--;
    if (index < 0) {
      index = 2;
    }
    track.style.transform = "translateX(-" + index * 450 + "px)";
  });
}


const close = document.querySelector(".close")
close.addEventListener("click", function () {
  document.querySelector(".header-free").style.display = "none";
})





const burger = document.querySelector('.burger');
const menu = document.querySelector('.header-nav__ul');
const closeBtn = document.querySelector('.burger-close');

burger.onclick = () => {
  burger.classList.toggle('is-open');
  menu.classList.toggle('is-open');
};

closeBtn.onclick = () => {
  burger.classList.remove('is-open');
  menu.classList.remove('is-open');
};

menu.onclick = (e) => {
  if (e.target.tagName === 'A') {
    burger.classList.remove('is-open');
    menu.classList.remove('is-open');
  }
};