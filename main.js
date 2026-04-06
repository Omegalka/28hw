function BaseSlider(selector, config = {}) {
  this.container = document.querySelector(selector);

  this.config = {
    autoplay: true,
    interval: 2000,
    showPoints: true,
    showArrows: true,
    showPlayButton: true,
    ...config
  };

  this.list = this.container.querySelector(".slider__list");
  this.items = this.container.querySelectorAll(".slider__item");
  this.current = 0;
  this.count = this.items.length;
  this.timerId = null;
  this.mode = "play";

  this.controls = null;
  this.pointsContainer = null;
  this.points = [];
  this.btnPrev = null;
  this.btnNext = null;
  this.btnPlay = null;
}

BaseSlider.prototype.mod = function (n, m) {
  return ((n % m) + m) % m;
};

BaseSlider.prototype.createControls = function () {
  const controls = document.createElement("div");
  controls.className = "slider__controls";

  if (this.config.showPlayButton) {
    this.btnPlay = document.createElement("button");
    this.btnPlay.className = "slider__controls-btn slider__controls-btn--play";
    this.btnPlay.innerHTML = `<i class="fa-solid fa-circle-pause"></i>`;
    controls.appendChild(this.btnPlay);
  }

  if (this.config.showArrows) {
    this.btnPrev = document.createElement("button");
    this.btnPrev.className = "slider__controls-btn slider__controls-btn-prev";
    this.btnPrev.innerHTML = `<i class="fa-solid fa-circle-arrow-left"></i>`;
    controls.appendChild(this.btnPrev);
  }

  if (this.config.showPoints) {
    this.pointsContainer = document.createElement("div");
    this.pointsContainer.className = "slider__points";

    for (let i = 0; i < this.count; i++) {
      const point = document.createElement("span");
      point.dataset.index = i;
      this.pointsContainer.appendChild(point);
    }

    controls.appendChild(this.pointsContainer);
    this.points = this.pointsContainer.querySelectorAll("span");
  }

  if (this.config.showArrows) {
    this.btnNext = document.createElement("button");
    this.btnNext.className = "slider__controls-btn slider__controls-btn-next";
    this.btnNext.innerHTML = `<i class="fa-solid fa-circle-arrow-right"></i>`;
    controls.appendChild(this.btnNext);
  }

  this.container.prepend(controls);
  this.controls = controls;
};

BaseSlider.prototype.updateSlides = function (prev, next) {
  this.items[prev].style.opacity = 0;
  this.items[next].style.opacity = 1;
};

BaseSlider.prototype.updatePoints = function (prev, next) {
  if (!this.points.length) return;
  this.points[prev].classList.remove("active");
  this.points[next].classList.add("active");
};

BaseSlider.prototype.render = function (nextIndex) {
  const prev = this.current;
  const next = this.mod(nextIndex, this.count);

  this.current = next;
  this.updateSlides(prev, next);
  this.updatePoints(prev, next);
};

BaseSlider.prototype.next = function () {
  this.render(this.current + 1);
};

BaseSlider.prototype.prev = function () {
  this.render(this.current - 1);
};

BaseSlider.prototype.goTo = function (index) {
  this.render(Number(index));
};

BaseSlider.prototype.startAuto = function () {
  this.stopAuto();

  if (!this.config.autoplay) return;

  this.timerId = setInterval(() => {
    this.next();
  }, this.config.interval);
};

BaseSlider.prototype.stopAuto = function () {
  if (this.timerId) {
    clearInterval(this.timerId);
    this.timerId = null;
  }
};

BaseSlider.prototype.setPlayIcon = function () {
  if (!this.btnPlay) return;
  const icon = this.btnPlay.querySelector("i");

  if (this.mode === "pause") {
    icon.classList.remove("fa-circle-pause");
    icon.classList.add("fa-circle-play");
  } else {
    icon.classList.remove("fa-circle-play");
    icon.classList.add("fa-circle-pause");
  }
};

BaseSlider.prototype.togglePlay = function () {
  this.mode = this.mode === "play" ? "pause" : "play";
  this.setPlayIcon();

  if (this.mode === "play") {
    this.startAuto();
  } else {
    this.stopAuto();
  }
};

BaseSlider.prototype.resetAutoIfPlaying = function () {
  if (this.mode === "play") {
    this.startAuto();
  }
};

BaseSlider.prototype.bindEvents = function () {
  if (this.btnPrev) {
    this.btnPrev.addEventListener("click", () => {
      this.prev();
      this.resetAutoIfPlaying();
    });
  }

  if (this.btnNext) {
    this.btnNext.addEventListener("click", () => {
      this.next();
      this.resetAutoIfPlaying();
    });
  }

  if (this.btnPlay) {
    this.btnPlay.addEventListener("click", () => {
      this.togglePlay();
    });
  }

  if (this.pointsContainer) {
    this.pointsContainer.addEventListener("click", (e) => {
      const point = e.target.closest("span");
      if (!point) return;

      this.goTo(point.dataset.index);
      this.resetAutoIfPlaying();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      this.prev();
      this.resetAutoIfPlaying();
    }

    if (e.key === "ArrowRight") {
      this.next();
      this.resetAutoIfPlaying();
    }
  });
};

BaseSlider.prototype.init = function () {
  if (!this.container || !this.count) return;

  this.createControls();

  this.items.forEach((item, index) => {
    item.style.opacity = index === 0 ? 1 : 0;
  });

  if (this.points.length) {
    this.points[0].classList.add("active");
  }

  this.bindEvents();
  this.startAuto();
};

BaseSlider.prototype.destroy = function () {
  this.stopAuto();
};

function TouchSlider(selector, config) {
  BaseSlider.call(this, selector, config);

  this.swipe = {
    active: false,
    startX: 0,
    lastX: 0
  };

  this.threshold = 50;
}

TouchSlider.prototype = Object.create(BaseSlider.prototype);
TouchSlider.prototype.constructor = TouchSlider;

TouchSlider.prototype.bindSwipe = function () {
  this.list.addEventListener("pointerdown", (e) => {
    this.swipe.active = true;
    this.swipe.startX = e.clientX;
    this.swipe.lastX = e.clientX;
  });

  this.list.addEventListener("pointermove", (e) => {
    if (!this.swipe.active) return;
    this.swipe.lastX = e.clientX;
  });

  this.list.addEventListener("pointerup", () => {
    if (!this.swipe.active) return;

    const dx = this.swipe.lastX - this.swipe.startX;
    this.swipe.active = false;

    if (Math.abs(dx) < this.threshold) return;

    if (dx < 0) this.next();
    else this.prev();

    this.resetAutoIfPlaying();
  });

  this.list.addEventListener("pointercancel", () => {
    this.swipe.active = false;
  });
};

TouchSlider.prototype.init = function () {
  BaseSlider.prototype.init.call(this);
  this.bindSwipe();
};