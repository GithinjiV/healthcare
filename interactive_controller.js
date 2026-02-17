const { Application, Controller } = window.Stimulus || Stimulus;

const app = Application.start();

app.register("navigation", class extends Controller {
  static targets = ["header"]

  connect() {
    this._onScroll = this._handleScroll.bind(this);
    window.addEventListener("scroll", this._onScroll, { passive: true });
    this._handleScroll();
  }

  disconnect() {
    window.removeEventListener("scroll", this._onScroll);
  }

  _handleScroll() {
    this.headerTarget.classList.toggle("scrolled", window.scrollY > 20);
  }
});

app.register("services", class extends Controller {
  static targets = ["trigger", "panel"]

  connect() {
    this._closeOnOutside = this._handleOutsideClick.bind(this);
    this._closeOnEscape = this._handleEscape.bind(this);
    document.addEventListener("click", this._closeOnOutside);
    document.addEventListener("keydown", this._closeOnEscape);
    this._closeTimer = null;
  }

  disconnect() {
    document.removeEventListener("click", this._closeOnOutside);
    document.removeEventListener("keydown", this._closeOnEscape);
    clearTimeout(this._closeTimer);
  }

  toggle(e) {
    e.stopPropagation();
    this.panelTarget.classList.contains("open") ? this.close() : this.open();
  }

  open() {
    clearTimeout(this._closeTimer);
    this.panelTarget.classList.add("open");
    this.triggerTarget.setAttribute("aria-expanded", "true");
  }

  close() {
    this._closeTimer = setTimeout(() => {
      this.panelTarget.classList.remove("open");
      this.triggerTarget.setAttribute("aria-expanded", "false");
    }, 100);
  }

  _handleOutsideClick(e) {
    if (!this.element.contains(e.target)) {
      clearTimeout(this._closeTimer);
      this.panelTarget.classList.remove("open");
      this.triggerTarget.setAttribute("aria-expanded", "false");
    }
  }

  _handleEscape(e) {
    if (e.key === "Escape") {
      clearTimeout(this._closeTimer);
      this.panelTarget.classList.remove("open");
      this.triggerTarget.setAttribute("aria-expanded", "false");
      this.triggerTarget.focus();
    }
  }
});

app.register("mobile-menu", class extends Controller {
  static targets = ["toggle", "menu"]

  toggle() {
    const isActive = this.menuTarget.classList.toggle("active");
    this.toggleTarget.classList.toggle("active", isActive);
    document.body.classList.toggle("menu-open", isActive);
  }

  close() {
    this.menuTarget.classList.remove("active");
    this.toggleTarget.classList.remove("active");
    document.body.classList.remove("menu-open");
  }
});

app.register("booking", class extends Controller {
  static targets = ["form", "field", "submitBtn", "submitText", "spinner", "success"]

  submit(e) {
    e.preventDefault();

    this.element.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));

    let valid = true;
    this.fieldTargets.forEach(field => {
      if (field.required && !field.value.trim()) {
        field.closest(".form-group").classList.add("has-error");
        valid = false;
      }
    });

    if (!valid) {
      const first = this.element.querySelector(".has-error input, .has-error select, .has-error textarea");
      if (first) first.focus();
      return;
    }

    this.submitBtnTarget.classList.add("loading");
    this.submitBtnTarget.disabled = true;

    setTimeout(() => {
      this.submitBtnTarget.classList.remove("loading");
      this.submitBtnTarget.disabled = false;
      this.formTarget.style.display = "none";
      this.successTarget.classList.add("visible");
    }, 1800);
  }
});
