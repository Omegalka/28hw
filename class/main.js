class Slider {
  constructor(selector, config = {}) {
    this.container = document.querySelector(selector);

    this.config = {
      autoplay: true,
      interval: 2000,
      showPoints: true,
      showArrows: true,
      showPlayButton: true,
      pauseOnHover: false,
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

  mod(n, m) {
    return ((n % m) + m) % m;
  }

  createControls() {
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
  }

  updateSlides(prev, next) {
    this.items[prev].style.opacity = 0;
    this.items[next].style.opacity = 1;
  }

  updatePoints(prev, next) {
    if (!this.points.length) return;
    this.points[prev].classList.remove("active");
    this.points[next].classList.add("active");
  }

  render(nextIndex) {
    const prev = this.current;
    const next = this.mod(nextIndex, this.count);

    this.current = next;
    this.updateSlides(prev, next);
    this.updatePoints(prev, next);
  }

  next() {
    this.render(this.current + 1);
  }

  prev() {
    this.render(this.current - 1);
  }

  goTo(index) {
    this.render(Number(index));
  }

  startAuto() {
    this.stopAuto();

    if (!this.config.autoplay) return;

    this.timerId = setInterval(() => {
      this.next();
    }, this.config.interval);
  }

  stopAuto() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setPlayIcon() {
    if (!this.btnPlay) return;
    const icon = this.btnPlay.querySelector("i");

    if (this.mode === "pause") {
      icon.classList.remove("fa-circle-pause");
      icon.classList.add("fa-circle-play");
    } else {
      icon.classList.remove("fa-circle-play");
      icon.classList.add("fa-circle-pause");
    }
  }

  togglePlay() {
    this.mode = this.mode === "play" ? "pause" : "play";
    this.setPlayIcon();

    if (this.mode === "play") this.startAuto();
    else this.stopAuto();
  }

  resetAutoIfPlaying() {
    if (this.mode === "play") {
      this.startAuto();
    }
  }

  bindEvents() {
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
  }

  init() {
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
  }

  destroy() {
    this.stopAuto();
  }
}

class AdvancedSlider extends Slider {
  constructor(selector, config = {}) {
    super(selector, config);

    this.swipe = {
      active: false,
      startX: 0,
      lastX: 0
    };

    this.threshold = 50;
  }

  bindSwipe() {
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
  }

  bindHoverPause() {
    if (!this.config.pauseOnHover) return;

    this.container.addEventListener("mouseenter", () => {
      if (this.mode === "play") {
        this.stopAuto();
      }
    });

    this.container.addEventListener("mouseleave", () => {
      if (this.mode === "play") {
        this.startAuto();
      }
    });
  }

  init() {
    super.init();
    this.bindSwipe();
    this.bindHoverPause();
  }
}