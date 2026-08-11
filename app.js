// ST Стоматологія — Lite. Мінімум JS: меню, модалка, форма, reveal.
(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  var burger = document.querySelector("[data-burger]");
  var nav = document.querySelector("[data-mobile-nav]");
  var scrim = document.querySelector("[data-scrim]");
  var navClose = document.querySelector("[data-nav-close]");

  function openNav() {
    nav.classList.add("is-open");
    nav.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeNav() {
    nav.classList.remove("is-open");
    nav.setAttribute("aria-hidden", "true");
    scrim.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (burger) burger.addEventListener("click", openNav);
  if (navClose) navClose.addEventListener("click", closeNav);
  if (scrim) scrim.addEventListener("click", closeNav);
  nav && nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  /* ---------- Booking modal ---------- */
  var modal = document.getElementById("booking-modal");
  var openers = document.querySelectorAll("[data-open-booking]");
  var closer = document.querySelector("[data-close-booking]");

  openers.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      // Only intercept for opening the dialog; still allow anchor fallback if JS fails
      if (modal && typeof modal.showModal === "function") {
        e.preventDefault();
        modal.showModal();
      }
    });
  });
  if (closer) closer.addEventListener("click", function () { modal.close(); });
  if (modal) modal.addEventListener("click", function (e) {
    var rect = modal.getBoundingClientRect();
    var inDialog = rect.top <= e.clientY && e.clientY <= rect.bottom && rect.left <= e.clientX && e.clientX <= rect.right;
    if (!inDialog) modal.close();
  });

  /* ---------- Forms (no backend wired — shows confirmation locally) ---------- */
  document.querySelectorAll("[data-booking], [data-booking-modal]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector('[name="website"]').value) return; // honeypot
      var success = form.querySelector("[data-form-success]");
      form.querySelectorAll("input, select").forEach(function (f) { f.disabled = true; });
      form.querySelector("button[type=submit]").disabled = true;
      if (success) success.hidden = false;
      setTimeout(function () {
        if (modal && modal.open && form.hasAttribute("data-booking-modal")) modal.close();
      }, 1800);
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
