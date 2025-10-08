let swiperInstance = null;

function shouldInitSwiper() {
  return window.innerWidth < 1280;
}

function createSwiper() {
  const Swiper = window.Swiper;

  if (!Swiper) {
    return;
  }

  const sliderEl = document.querySelector("#slider");
  if (!sliderEl) {
    return;
  }

  if (swiperInstance) {
    return;
  }

  swiperInstance = new Swiper("#slider", {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    speed: 600,
    effect: "slide",
    navigation: {
      nextEl: "#sliderNext",
      prevEl: "#sliderPrev",
    },
    breakpoints: {
      1024: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
    },
  });
}

function destroySwiper() {
  if (swiperInstance) {
    swiperInstance.destroy(true, true);
    swiperInstance = null;
  }
}

function handleResize() {
  if (shouldInitSwiper()) {
    if (!swiperInstance) {
      createSwiper();
    }
  } else {
    if (swiperInstance) {
      destroySwiper();
    }
  }
}

export function initSlider() {
  handleResize();

  window.addEventListener("resize", handleResize);
}
