// jQuery is used for the mobile navigation and simple reveal animations.
$(document).ready(function () {
  // Open and close the navigation menu on small screens.
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    const isOpen = $(".nav-links").hasClass("open");
    $(this).attr("aria-expanded", isOpen);
  });

  // Close the mobile menu after choosing a page.
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false");
  });

  // Reveal page sections as they appear.
  function showVisibleSections() {
    $(".reveal").each(function () {
      const elementTop = $(this).offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height() - 40;
      if (elementTop < windowBottom) $(this).addClass("visible");
    });
  }
  showVisibleSections();
  $(window).on("scroll", showVisibleSections);

  // Display the current year in the footer.
  $(".year").text(new Date().getFullYear());

  // Restore the selected theme and allow the visitor to switch themes.
  if (localStorage.getItem("portfolio-theme") === "dark") $("body").addClass("dark");
  updateThemeButton();
  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("portfolio-theme", $("body").hasClass("dark") ? "dark" : "light");
    updateThemeButton();
  });

  function updateThemeButton() {
    $(".theme-toggle").text($("body").hasClass("dark") ? "☀" : "☾");
  }

  // The contact form prepares an email; a static GitHub Pages site cannot
  // receive/store form submissions without a separate backend service.
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const name = $("#visitor-name").val().trim();
    const email = $("#visitor-email").val().trim();
    const message = $("#visitor-message").val().trim();
    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent("From: " + name + "\nEmail: " + email + "\n\n" + message);
    // Replace the placeholder address below with your real email address.
    window.location.href = "mailto:your.email@example.com?subject=" + subject + "&body=" + body;
    $("#form-note").text("Your email application should open with the message prepared. Update the placeholder email address in contact.html / script.js first.");
  });
});
