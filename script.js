/**
 * Google Form submission config.
 *
 * Posts to:
 *   https://docs.google.com/forms/d/e/<formId>/formResponse
 *
 * entries: the entry.XXXXXXXX name of each question.
 * Goal values must match the form choices exactly:
 *   "Photo calorie scan", "Workout plan", "Diet plan with recipes",
 *   "Walk tracking", "Something else"
 * hasIphone values must be exactly "Yes" or "No".
 */
const CONFIG = {
  formId: "1FAIpQLSfi-HrA6pE3GRi4l9PQNH-zDQMl2OKzE8WU1DePuXfp051uAw",
  entries: {
    email: "entry.612255778",
    firstName: "entry.1912670892",
    goal: "entry.1315648566",
    hasIphone: "entry.200953441",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const form = document.getElementById("waitlist-form");
const success = document.getElementById("success");
const errorEl = document.getElementById("form-error");
const submitBtn = document.getElementById("submit-btn");
const emailInput = document.getElementById("email");

function showSuccess() {
  form.hidden = true;
  success.hidden = false;
}

function showError(message) {
  errorEl.hidden = !message;
  errorEl.textContent = message || "";
}

function isValidEmail(value) {
  return EMAIL_RE.test(String(value).trim());
}

emailInput.addEventListener("input", () => {
  emailInput.classList.remove("invalid");
  if (!errorEl.hidden) showError("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Honeypot: bots that fill hidden fields are dropped silently.
  const honeypot = document.getElementById("company");
  if (honeypot && honeypot.value.trim()) {
    showSuccess();
    return;
  }

  const email = emailInput.value.trim();
  const firstName = document.getElementById("first-name").value.trim();
  const goal = document.getElementById("goal").value;
  const hasIphone = (form.querySelector('input[name="hasIphone"]:checked') || {}).value || "";

  if (!isValidEmail(email)) {
    emailInput.classList.add("invalid");
    emailInput.focus();
    showError("Please enter a valid email address.");
    return;
  }

  const body = new URLSearchParams();
  body.set(CONFIG.entries.email, email);
  if (firstName) body.set(CONFIG.entries.firstName, firstName);
  if (goal) body.set(CONFIG.entries.goal, goal);
  if (hasIphone) body.set(CONFIG.entries.hasIphone, hasIphone);

  submitBtn.disabled = true;
  submitBtn.textContent = "Joining…";

  const url = "https://docs.google.com/forms/d/e/" + encodeURIComponent(CONFIG.formId) + "/formResponse";

  fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  })
    .then(showSuccess)
    .catch(showSuccess)
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Join the waitlist";
    });
});

// Local preview helper for design review. Not used in production.
if (new URLSearchParams(location.search).get("preview") === "success") {
  showSuccess();
}
