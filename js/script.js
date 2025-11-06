// === APPLY SAVED THEME IMMEDIATELY (no white flash) ===
(function () {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
    document.body.classList.add("dark");
  }
  // показываем страницу только после применения темы
  document.documentElement.classList.add("ready");
})();

$(document).ready(function () {

  /* --- ACTIVE PAGE HIGHLIGHT --- */
  let current = window.location.pathname.split("/").pop();
  if (!current || current === "/" || current === "index" || current === "index/") {
    current = "index.html";
  }

  $(".navbar-nav .link").each(function () {
    const href = $(this).attr("href");
    if (href && href.split("/").pop() === current) {
      $(".navbar-nav .link").removeClass("actv");
      $(this).addClass("actv");
    }
  });

  /* --- INITIAL ANIMATION --- */
  $(".hdr, .wrap, .ftr").css({ opacity: 0, transform: "translateY(20px)" });

  $(".hdr").animate({ opacity: 1, top: 0 }, 200);
  setTimeout(() => $(".wrap").animate({ opacity: 1, top: 0 }, 200), 100);
  setTimeout(() => $(".ftr").animate({ opacity: 1, top: 0 }, 200), 150);

  /* --- SCROLL FADE-IN ANIMATION --- */
  $(".blk, .ask, .card").css({ opacity: 0, position: "relative", top: "20px" });

  if ($(document).height() <= $(window).height() + 50) {
    $(".blk, .ask, .card").css({ opacity: 1, top: 0 });
  }

  function fadeInOnScroll() {
    $(".blk, .ask, .card").each(function () {
      const elemTop = $(this).offset().top;
      const winBottom = $(window).scrollTop() + $(window).height();
      if (elemTop < winBottom - 50 && $(this).css("opacity") == 0) {
        $(this).animate({ opacity: 1, top: 0 }, 250);
      }
    });
  }

  fadeInOnScroll();
  $(window).on("scroll", fadeInOnScroll);

  /* --- FAQ (Help page) SLIDE TOGGLE --- */
  $(".ask").on("click", function () {
    const ans = $(this).next(".ans");
    $(".ans").not(ans).slideUp(200);
    ans.stop(true, true).slideToggle(200);
  });

  /* --- FOOTER SLIDE-IN WHEN VISIBLE --- */
  $(window).on("scroll", function () {
    const footer = $(".ftr");
    const trigger = $(document).height() - $(window).height() - 100;
    if ($(window).scrollTop() > trigger) {
      footer.addClass("visible");
    }
  });

  /* --- AUTO YEAR IN FOOTER --- */
  const year = new Date().getFullYear();
  $(".copy").text(`© ${year} MSG. Powered by Nuraly Zhandossov.`);

  /* --- THEME TOGGLE --- */
  const toggle = $("#theme-toggle, #themeToggle, .btn.toggle").first();
  const icon = toggle.length ? toggle.find("i").first() : $();

  if ($("body").hasClass("dark")) {
    icon.removeClass("fa-moon").addClass("fa-sun");
  } else {
    icon.removeClass("fa-sun").addClass("fa-moon");
  }

  if (toggle.length) {
    toggle.on("click", function () {
      $("html, body").toggleClass("dark");
      const isDark = $("body").hasClass("dark");
      if (isDark) {
        localStorage.setItem("theme", "dark");
        icon.removeClass("fa-moon").addClass("fa-sun");
      } else {
        localStorage.setItem("theme", "light");
        icon.removeClass("fa-sun").addClass("fa-moon");
      }
    });
  }
});
