/**
 * Google Form submission config.
 *
 * Replace the placeholders with the real values before publishing
 * this page to GitHub Pages.
 *
 * formId: the public form ID from the URL
 *   https://docs.google.com/forms/d/e/FORM_ID/viewform
 *
 * entries: the entry.XXXXXXXX name of each question, copied from
 *   the form HTML (inspect each input's name attribute).
 */
const CONFIG = {
  formId: "YOUR_GOOGLE_FORM_ID",
  entries: {
    email: "entry.XXXXXXXX",
    firstName: "entry.XXXXXXXX",
    goal: "entry.XXXXXXXX",
    hasIphone: "entry.XXXXXXXX",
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
