const announcer = document.getElementById("live-announcer");

function announce(message) {
  if (!announcer) return;
  announcer.textContent = "";
  window.setTimeout(() => {
    announcer.textContent = message;
  }, 30);
}

// Dark Mode Toggle (aria-pressed state)
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  const isPressed = themeToggle.getAttribute("aria-pressed") === "true";
  const nextState = !isPressed;
  themeToggle.setAttribute("aria-pressed", String(nextState));
  document.body.classList.toggle("dark-mode", nextState);
  announce(nextState ? "Dark mode enabled." : "Light mode enabled.");
});

// Schedule Tabs (Roving tabindex + ArrowLeft/ArrowRight/Home/End)
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(targetTab, moveFocus = false) {
  tabs.forEach((tab) => {
    const selected = tab === targetTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });

  panels.forEach((panel) => {
    panel.hidden = panel.id !== targetTab.getAttribute("aria-controls");
  });

  if (moveFocus) {
    targetTab.focus();
  }
  announce(`${targetTab.textContent.trim()} selected.`);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab, false));

  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    }
  });
});

// FAQ Accordion (aria-expanded + hidden)
const accordionTriggers = document.querySelectorAll(".accordion-trigger");

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const nextExpanded = !expanded;
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const icon = trigger.querySelector(".accordion-icon");

    trigger.setAttribute("aria-expanded", String(nextExpanded));
    if (panel) panel.hidden = !nextExpanded;
    if (icon) icon.textContent = nextExpanded ? "-" : "+";
  });
});

// Workshop Info Modal (<dialog> with Escape & focus restoration)
const modal = document.getElementById("info-modal");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");

openModalBtn.addEventListener("click", () => {
  modal.showModal();
  closeModalBtn.focus();
  announce("Workshop highlights dialog opened.");
});

closeModalBtn.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("close", () => {
  openModalBtn.focus();
  announce("Workshop highlights dialog closed.");
});

// Registration Form Validation
const form = document.getElementById("registration-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email-address");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");

function setFieldError(input, errorEl, message) {
  if (message) {
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.hidden = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();

  const nameMsg =
    nameValue.length < 2 ? "Please enter at least 2 characters for your full name." : "";
  const emailMsg = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
    ? "Please enter a valid email address (example: sireesha@example.com)."
    : "";

  setFieldError(nameInput, nameError, nameMsg);
  setFieldError(emailInput, emailError, emailMsg);

  if (nameMsg) {
    nameInput.focus();
    return;
  }
  if (emailMsg) {
    emailInput.focus();
    return;
  }

  const batch = form.querySelector('input[name="batch"]:checked')?.value || "Morning Cohort";
  formStatus.textContent = `Seat reserved for ${nameValue} (${batch}). Confirmation sent to ${emailValue}.`;
  formStatus.hidden = false;
  announce(formStatus.textContent);
  form.reset();
});
