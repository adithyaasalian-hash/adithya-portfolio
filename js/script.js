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

  // Resume editor: save details in this browser and update the displayed resume.
  const resumeFields = [
    "resume-profile", "resume-degree", "resume-college", "resume-degree-year",
    "resume-class12", "resume-class12-institution", "resume-class12-year",
    "resume-class10", "resume-class10-institution", "resume-class10-year",
    "resume-skills", "resume-project1-title", "resume-project1-desc",
    "resume-project2-title", "resume-project2-desc", "resume-project3-title",
    "resume-project3-desc", "resume-certifications"
  ];

  const defaultResume = {
    "resume-profile": "Date of birth: 13-1-2007\nThird-year Computer Science and Engineering student with an 8.16 CGPA, seeking backend development and software development internships. Project experience includes backend and database work for a coffee price aggregation application, frontend and documentation contributions to a cybersecurity hackathon proposal, and an AI-assisted internship aggregation platform under development. Interested in building practical software, working with databases and strengthening backend development skills.",
    "resume-degree": "B.E. - Computer Science and Engineering",
    "resume-college": "Shri Madhwa Vadiraja Institute of Technology and Management",
    "resume-degree-year": "2024-2028 (Expected) | CGPA: 8.16",
    "resume-class12": "Pre-University Course",
    "resume-class12-institution": "",
    "resume-class12-year": "84.33%",
    "resume-class10": "SSLC",
    "resume-class10-institution": "",
    "resume-class10-year": "90.4%",
    "resume-skills": "Python (Basic), Java (Basic), C (Low), C++ (Low), JavaScript (Low), HTML (Basic), CSS (Basic), MySQL (Beginner), MongoDB (Beginner), XAMPP, Pandas, NumPy, Matplotlib, VS Code, Git (Beginner), GitHub (Beginner), MySQL Workbench, Eclipse, PyCharm, ChatGPT, DSA and problem-solving, Data analysis (learning), AI-assisted coding and debugging, Microsoft Word, Microsoft PowerPoint, Microsoft Excel, Flask, React, Vite, Tailwind CSS, Express, FastAPI, fastembed, Node.js",
    "resume-project1-title": "Coffee Price Aggregator",
    "resume-project1-desc": "College mini-project | Team of 4. Developing an application to help coffee farmers access market prices. Individual contribution: backend development and database management. Stack: Python, Flask, MySQL, HTML, CSS and JavaScript.",
    "resume-project2-title": "SecurePass - Multi-Level Identity & Document Verification",
    "resume-project2-desc": "SIH 2026 internal hackathon proposal. Contributed to frontend development, research, documentation and presentation for an identity-document screening system. The team was shortlisted at the college-level internal hackathon for the Smart India Hackathon portal. Problem Statement ID: 26188; Team ID: 25; Team: Error_Breakerzz.",
    "resume-project3-title": "Internship Aggregator",
    "resume-project3-desc": "Personal project | In development. Built with AI assistance and currently working with some features incomplete. Intended to aggregate internship listings and support resume/skill matching. Technologies: React, Vite, Tailwind CSS, Node.js, Express, Python, FastAPI, fastembed and MongoDB.",
    "resume-certifications": "Cisco Networking Basics - Cisco Networking Academy (NetAcad); completion year not confirmed\nMembership: IEEE\nMembership: NSS\nLanguages: Kannada (Fluent), English (Intermediate), Hindi (Fluent)\nStrengths: Time management, problem-solving, communication and leadership\nInternship availability: After current semester\nPreferred work mode: Hybrid"
  };

  function renderResume(data) {
    const resume = { ...defaultResume, ...data };
    $("#display-resume-profile").text(resume["resume-profile"]);
    $("#display-resume-degree").text(resume["resume-degree"]);
    $("#display-resume-college").text(resume["resume-college"]);
    $("#display-resume-degree-year").text(resume["resume-degree-year"]);
    $("#display-resume-class12").text(resume["resume-class12"]);
    $("#display-resume-class12-institution").text(resume["resume-class12-institution"]);
    $("#display-resume-class12-year").text(resume["resume-class12-year"]);
    $("#display-resume-class10").text(resume["resume-class10"]);
    $("#display-resume-class10-institution").text(resume["resume-class10-institution"]);
    $("#display-resume-class10-year").text(resume["resume-class10-year"]);

    const skills = resume["resume-skills"]
      .split(",").map(skill => skill.trim()).filter(Boolean);
    $("#display-resume-skills").empty();
    skills.forEach(skill => $("#display-resume-skills").append($("<span>").text(skill)));

    $("#display-resume-project1-title").text(resume["resume-project1-title"]);
    $("#display-resume-project1-desc").text(resume["resume-project1-desc"]);
    $("#display-resume-project2-title").text(resume["resume-project2-title"]);
    $("#display-resume-project2-desc").text(resume["resume-project2-desc"]);
    $("#display-resume-project3-title").text(resume["resume-project3-title"]);
    $("#display-resume-project3-desc").text(resume["resume-project3-desc"]);

    const certificationItems = resume["resume-certifications"]
      .split("\n").map(item => item.trim()).filter(Boolean);
    $("#display-resume-certifications").empty();
    certificationItems.forEach(item => $("#display-resume-certifications").append($("<li>").text(item)));
  }

  function loadResume() {
    const saved = localStorage.getItem("portfolio-resume");
    let savedData = {};
    if (saved) {
      try { savedData = JSON.parse(saved); } catch (error) { savedData = {}; }
    }
    const data = { ...defaultResume, ...savedData };
    resumeFields.forEach(field => $("#" + field).val(data[field] || ""));
    renderResume(data);
  }

  $("#edit-resume").on("click", function () {
    $("#resume-editor").prop("hidden", false).addClass("visible");
    $(this).text("Editing resume").prop("disabled", true);
    $("#resume-editor")[0].scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#cancel-resume").on("click", function () {
    $("#resume-editor").prop("hidden", true);
    $("#edit-resume").text("Edit resume").prop("disabled", false);
  });

  $("#reset-resume").on("click", function () {
    localStorage.removeItem("portfolio-resume");
    resumeFields.forEach(field => $("#" + field).val(defaultResume[field] || ""));
    renderResume(defaultResume);
    $("#resume-status").text("Resume reset to the supplied details.");
  });

  $("#resume-form").on("submit", function (event) {
    event.preventDefault();
    const data = {};
    resumeFields.forEach(field => data[field] = $("#" + field).val().trim());
    localStorage.setItem("portfolio-resume", JSON.stringify(data));
    renderResume(data);
    $("#resume-status").text("Resume saved on this browser.");
  });

  if ($("#resume-form").length) loadResume();

  // The contact form prepares an email; a static GitHub Pages site cannot
  // receive/store form submissions without a separate backend service.
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const name = $("#visitor-name").val().trim();
    const email = $("#visitor-email").val().trim();
    const message = $("#visitor-message").val().trim();
    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent("From: " + name + "\nEmail: " + email + "\n\n" + message);
    window.location.href = "mailto:adithyaasalian0113@gmail.com?subject=" + subject + "&body=" + body;
    $("#form-note").text("Your email application should open with the message prepared.");
  });
});
