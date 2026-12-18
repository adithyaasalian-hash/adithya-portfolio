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

  // Edit and persist bio-data on the About page.
  const biodataFields = [
    "full-name", "dob", "location", "languages", "email", "phone",
    "career-objective", "degree", "college", "degree-score",
    "class12", "class12-score", "class10", "class10-score"
  ];

  function loadBioData() {
    const saved = localStorage.getItem("portfolio-biodata");
    if (!saved) return;

    const data = JSON.parse(saved);
    biodataFields.forEach((field) => {
      if (data[field] !== undefined) $("#" + field).val(data[field]);
    });
    renderBioData(data);
  }

  function renderBioData(data) {
    $("#display-full-name").text(data["full-name"] || "Adithya A Salian");
    $("#display-dob").text(formatDate(data.dob));
    $("#display-location").text(data.location || "[Add city, state]");
    $("#display-languages").text(data.languages || "[Add languages]");
    $("#display-email").text(data.email || "[Add email address]");
    $("#display-phone").text(data.phone || "[Add phone number]");
    $("#display-objective").text(data["career-objective"] || "To learn continuously, strengthen my technical and professional skills, and contribute sincerely to meaningful projects while growing as a responsible professional.");
    $("#display-degree").text(data.degree || "[Degree / Course]");
    $("#display-college").text(data.college || "[College / Institution name]");
    $("#display-degree-score").text(data["degree-score"] || "[Year of study] · [CGPA / Percentage]");
    $("#display-class12").text(data.class12 || "[Pre-university / Class 12]");
    $("#display-class12-score").text(data["class12-score"] || "[Year] · [Percentage]");
    $("#display-class10").text(data.class10 || "[Class 10]");
    $("#display-class10-score").text(data["class10-score"] || "[Year] · [Percentage]");
  }

  function formatDate(value) {
    if (!value) return "[Add date of birth]";
    const date = new Date(value + "T00:00:00");
    return date.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  }

  $("#edit-biodata").on("click", function () {
    $("#biodata-editor").prop("hidden", false).addClass("visible");
    $(this).text("Editing bio-data").prop("disabled", true);
    $("#biodata-editor")[0].scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#cancel-biodata").on("click", function () {
    $("#biodata-editor").prop("hidden", true);
    $("#edit-biodata").text("Edit bio-data").prop("disabled", false);
  });

  $("#reset-biodata").on("click", function () {
    localStorage.removeItem("portfolio-biodata");
    $("#biodata-form")[0].reset();
    renderBioData({});
    $("#biodata-status").text("Saved bio-data has been reset.");
  });

  $("#biodata-form").on("submit", function (event) {
    event.preventDefault();
    const data = {};
    biodataFields.forEach((field) => data[field] = $("#" + field).val().trim());
    localStorage.setItem("portfolio-biodata", JSON.stringify(data));
    renderBioData(data);
    $("#biodata-status").text("Bio-data saved on this browser.");
  });

  if ($("#biodata-form").length) loadBioData();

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
