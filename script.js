const form = document.querySelector("#registration-form");
const statusBox = document.querySelector("#form-status");
const confirmation = document.querySelector("#confirmation");
const summary = document.querySelector("#summary");
const fields = {
  fullName: document.querySelector("#full-name"),
  email: document.querySelector("#email"),
  phone: document.querySelector("#phone"),
  year: document.querySelector("#year"),
  terms: document.querySelector("#terms")
};

const errorElements = {
  fullName: document.querySelector("#name-error"),
  email: document.querySelector("#email-error"),
  phone: document.querySelector("#phone-error"),
  year: document.querySelector("#year-error"),
  workshop: document.querySelector("#workshop-error"),
  terms: document.querySelector("#terms-error")
};

function setError(key, message, controls = []) {
  errorElements[key].textContent = message ? `Error: ${message}` : "";
  controls.forEach(control => {
    if (message) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
  });
}

function validateField(key) {
  const value = fields[key].value.trim();
  let message = "";

  if (key === "fullName" && !value) message = "Please enter your name.";
  if (key === "email") {
    if (!value) message = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Enter a valid email address, for example name@example.com.";
  }
  if (key === "phone") {
    if (!value) message = "Please enter your phone number.";
    else if (!/^\d{10}$/.test(value)) message = "Phone number must contain exactly 10 digits.";
  }
  if (key === "year" && !value) message = "Please select your year of study.";
  if (key === "terms" && !fields.terms.checked) message = "You must agree before registering.";

  setError(key, message, [fields[key]]);
  return !message;
}

function validateWorkshop() {
  const radios = [...form.querySelectorAll('input[name="workshop"]')];
  const selected = radios.some(radio => radio.checked);
  setError("workshop", selected ? "" : "Please choose one workshop.", radios);
  return selected;
}

function validateAll() {
  const results = Object.keys(fields).map(validateField);
  results.push(validateWorkshop());
  return results.every(Boolean);
}

Object.keys(fields).forEach(key => {
  const eventName = key === "terms" || key === "year" ? "change" : "input";
  fields[key].addEventListener(eventName, () => {
    validateField(key);
    statusBox.textContent = "";
    statusBox.className = "status";
  });
});
form.querySelectorAll('input[name="workshop"]').forEach(radio => {
  radio.addEventListener("change", () => {
    validateWorkshop();
    statusBox.textContent = "";
    statusBox.className = "status";
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateAll()) {
    statusBox.textContent = "⚠ Please correct the errors listed above.";
    statusBox.className = "status error-status";
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const entries = [
    ["Name", data.get("fullName")],
    ["Email", data.get("email")],
    ["Phone", data.get("phone")],
    ["Year of study", data.get("year")],
    ["Workshop", data.get("workshop")]
  ];
  summary.replaceChildren();
  entries.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    summary.append(dt, dd);
  });

  form.closest(".panel").hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

document.querySelector("#register-another").addEventListener("click", () => {
  form.reset();
  Object.keys(fields).forEach(key => setError(key, "", [fields[key]]));
  setError("workshop", "", [...form.querySelectorAll('input[name="workshop"]')]);
  statusBox.textContent = "";
  statusBox.className = "status";
  confirmation.hidden = true;
  form.closest(".panel").hidden = false;
  fields.fullName.focus();
});
