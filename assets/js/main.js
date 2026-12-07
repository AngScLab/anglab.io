// Ang Lab site scripts: mobile menu, home page banner pause button, and a small photo lightbox.
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  // Pause button for the animated network banner on the home page
  var hero = document.querySelector(".net-hero");
  var pauseBtn = hero && hero.querySelector(".net-hero-pause");
  if (hero && pauseBtn && window.NetworkBackground) {
    window.NetworkBackground.auto();
    var net = hero.networkBackground;
    if (net && !net.isStill()) {
      pauseBtn.hidden = false;
      pauseBtn.addEventListener("click", function () {
        var paused = net.toggle();
        var label = paused ? "Resume animation" : "Pause animation";
        pauseBtn.classList.toggle("is-paused", paused);
        pauseBtn.setAttribute("aria-label", label);
        pauseBtn.title = label;
      });
    }
  }

  // Lightbox for any list marked with data-lightbox
  var groups = document.querySelectorAll("[data-lightbox]");
  if (!groups.length) return;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous photo">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lb-next" type="button" aria-label="Next photo">&#8250;</button>' +
    '<p class="lb-count"></p>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var count = box.querySelector(".lb-count");
  var links = [];
  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + links.length) % links.length;
    img.src = links[index].getAttribute("href");
    var thumb = links[index].querySelector("img");
    img.alt = thumb ? thumb.alt : "";
    count.textContent = index + 1 + " of " + links.length;
  }

  function open(groupLinks, i, trigger) {
    links = groupLinks;
    opener = trigger;
    show(i);
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  }

  function close() {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    img.removeAttribute("src");
    if (opener) opener.focus();
  }

  groups.forEach(function (group) {
    var groupLinks = Array.prototype.slice.call(group.querySelectorAll("a"));
    groupLinks.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        open(groupLinks, i, a);
      });
    });
  });

  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
