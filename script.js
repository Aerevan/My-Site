// Run after the page loads (defer in HTML makes this safe)
document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // Task A: Change Theme
  // =========================
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
    });
  }

  // =========================
  // Task B: Edit Job Title
  // =========================
  const editJobBtn = document.getElementById("editJobBtn");
  const jobTitle = document.getElementById("jobTitle");

  if (editJobBtn && jobTitle) {
    editJobBtn.addEventListener("click", function () {
      const current = jobTitle.textContent;
      const updated = prompt("Enter your new job title:", current);

      // Only update if user typed something valid
      if (updated !== null && updated.trim() !== "") {
        jobTitle.textContent = updated.trim();
      }
    });
  }

  // =========================
  // Task C: Show/Hide Skills
  // =========================
  const toggleSkillsBtn = document.getElementById("toggleSkillsBtn");
  const skillsSection = document.getElementById("skillsSection");

  if (toggleSkillsBtn && skillsSection) {
    toggleSkillsBtn.addEventListener("click", function () {
      const isHidden = skillsSection.style.display === "none";

      if (isHidden) {
        skillsSection.style.display = "block";
        toggleSkillsBtn.textContent = "Hide Skills";
      } else {
        skillsSection.style.display = "none";
        toggleSkillsBtn.textContent = "Show Skills";
      }
    });
  }

  // =========================
  // Task D: Live Character Counter (200 max)
  // =========================
  const msgBox = document.getElementById("msgBox");
  const counter = document.getElementById("counter");

  if (msgBox && counter) {
    const maxLen = msgBox.maxLength || 200;

    function updateCounter() {
      const remaining = maxLen - msgBox.value.length;
      counter.textContent = remaining;
    }

    // PDF mentions keyup, but input also covers paste/mobile
    msgBox.addEventListener("keyup", updateCounter);
    msgBox.addEventListener("input", updateCounter);

    // Initialize
    updateCounter();
  }

  // =========================
  // Task F: Display Today's Date
  // =========================
  const dateDisplay = document.getElementById("dateDisplay");
  if (dateDisplay) {
    const today = new Date();
    dateDisplay.textContent = today.toDateString();
  }

  // =========================
  // Task G: Greeting Based on Time
  // =========================
  const greeting = document.getElementById("greeting");

  if (greeting) {
    const hour = new Date().getHours();
    let message = "Hello!";

    if (hour < 12) {
      message = "Good morning!";
    } else if (hour < 18) {
      message = "Good afternoon!";
    } else {
      message = "Good evening!";
    }

    greeting.textContent = message;
  }



});

// =========================
// Task E: Form Validation
// (must be global for onclick)
// =========================
function validateForm() {
  const nameField = document.getElementById("nameField");
  const emailField = document.getElementById("emailField");

  const nameVal = nameField ? nameField.value.trim() : "";
  const emailVal = emailField ? emailField.value.trim() : "";

  if (nameVal === "" || emailVal === "") {
    alert("Please fill out both Name and Email before sending.");
    return false; // stop form submit
  }

  return true; // allow submit
}
