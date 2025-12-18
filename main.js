let currentImgIndex = 0;

const cacheDOM = (function () {
  const imgCarousels = document.querySelectorAll(".img-carousel");

  return {
    imgCarousels,
  };
})();

const shuffleInterval = (imgContainer, imgNavDotContainer, interval) => {
  return setInterval(() => {
    showNextImg(imgContainer, imgNavDotContainer);
  }, interval);
};

let myShuffleInterval;

const initImgCarousels = (function () {
  for (let i = 0; i < cacheDOM.imgCarousels.length; i++) {
    const imgCarousel = cacheDOM.imgCarousels[i];
    const imgPrevBtn = imgCarousel.querySelector(".img-prev-btn");
    const imgNextBtn = imgCarousel.querySelector(".img-next-btn");
    const imgContainer = imgCarousel.querySelector(".img-carousel-container");
    const imgNavDotContainer = imgCarousel.querySelector(".img-nav-dots");

    myShuffleInterval = shuffleInterval(imgContainer, imgNavDotContainer, 5000);

    imgPrevBtn.addEventListener("click", () =>
      showPrevImg(imgContainer, imgNavDotContainer)
    );
    imgNextBtn.addEventListener("click", () =>
      showNextImg(imgContainer, imgNavDotContainer)
    );

    for (let j = 0; j < imgContainer.childElementCount; j++) {
      const navDot = document.createElement("div");
      navDot.classList.add("img-nav-dot");
      navDot.style.height = "24px";
      navDot.style.width = "24px";
      navDot.style.borderRadius = "12px";

      if (j === 0) navDot.dataset.active = "true";

      imgNavDotContainer.appendChild(navDot);

      navDot.addEventListener("click", () =>
        showImgByIndex(imgContainer, imgNavDotContainer, j)
      );
    }
  }
})();

const showPrevImg = (imgContainer, imgNavDotContainer) => {
  imgContainer.children[currentImgIndex].classList.add("hidden");
  imgNavDotContainer.children[currentImgIndex].dataset.active = "false";

  if (currentImgIndex <= 0) {
    currentImgIndex = imgContainer.childElementCount - 1;
  } else {
    currentImgIndex--;
  }

  imgContainer.children[currentImgIndex].classList.remove("hidden");
  imgNavDotContainer.children[currentImgIndex].dataset.active = "true";

  clearInterval(myShuffleInterval);
  myShuffleInterval = shuffleInterval(imgContainer, imgNavDotContainer, 5000);
};

const showNextImg = (imgContainer, imgNavDotContainer) => {
  imgContainer.children[currentImgIndex].classList.add("hidden");
  imgNavDotContainer.children[currentImgIndex].dataset.active = "false";

  if (currentImgIndex >= imgContainer.childElementCount - 1) {
    currentImgIndex = 0;
  } else {
    currentImgIndex++;
  }

  imgContainer.children[currentImgIndex].classList.remove("hidden");
  imgNavDotContainer.children[currentImgIndex].dataset.active = "true";

  clearInterval(myShuffleInterval);
  myShuffleInterval = shuffleInterval(imgContainer, imgNavDotContainer, 5000);
};

const showImgByIndex = (imgContainer, imgNavDotContainer, imgIndex) => {
  if (imgIndex < 0 || imgIndex >= imgContainer.childElementCount) return;

  imgContainer.children[currentImgIndex].classList.add("hidden");
  imgContainer.children[imgIndex].classList.remove("hidden");

  imgNavDotContainer.children[currentImgIndex].dataset.active = "false";
  imgNavDotContainer.children[imgIndex].dataset.active = "true";

  currentImgIndex = imgIndex;

  clearInterval(myShuffleInterval);
  myShuffleInterval = shuffleInterval(imgContainer, imgNavDotContainer, 5000);
};
