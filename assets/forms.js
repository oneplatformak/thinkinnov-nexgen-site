const copy = {
  en: {
    name: "Enter your name.",
    email: "Enter a valid email address.",
    message: "Enter a message.",
    robot: "Please confirm you are not a robot.",
    summary: "Check the highlighted fields.",
    sent: "Your email app should open with this message addressed to info@thinkinnovnexgen.com. Please send it to finish. This page does not store the message.",
    fallback: "If no email app opens, send the same details to info@thinkinnovnexgen.com.",
    contactSent: "Thank you. Your message has been sent, and the team will reply.",
    contactFailed: "We could not send your message. Please try again in a moment, or email info@thinkinnovnexgen.com.",
    contactPreview: "This preview cannot send the message. Use the form on thinkinnovnexgen.co.jp, or email info@thinkinnovnexgen.com.",
    first_name: "Enter your first name.",
    last_name: "Enter your last name.",
    phone: "Enter a contact number.",
    graduation: "Enter your year of graduation.",
    gender: "Select a gender option.",
    experience: "Enter your overall experience in years.",
    employer: "Enter your current employer. Use “None” if this is your first role.",
    current_ctc: "Enter your current compensation.",
    expected_ctc: "Enter your expected compensation.",
    notice: "Enter your notice period in days.",
    skills: "Enter your skill set.",
    source: "Tell us how you heard about this role.",
    current_location: "Enter your current location.",
    preferred_location: "Enter your preferred location.",
    resume: "Choose a PDF, DOC or DOCX resume.",
    resumeSize: "Resume must be 10 MB or smaller.",
    contactSubject: "Message to info@thinkinnovnexgen.com",
    applySubject: "Interest in working at ThinkInnov Solution NEXGEN Technology"
  },
  ja: {}
};
Object.keys(copy.en).forEach((key) => {
  copy.ja[key] = window.jpText[copy.en[key]] || copy.en[key];
});

function messages() {
  return document.documentElement.lang === "ja" ? copy.ja : copy.en;
}

function fieldBox(field) {
  return field.closest("label") || field.parentElement;
}

function clearForm(form) {
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  form.querySelectorAll(".field-error").forEach((node) => node.remove());
}

function showError(field, text) {
  field.setAttribute("aria-invalid", "true");
  const note = document.createElement("span");
  note.className = "field-error";
  note.textContent = text;
  fieldBox(field).appendChild(note);
}

function setStatus(form, kind, text) {
  const status = form.querySelector(".form-status");
  if (!status) return;
  status.hidden = false;
  status.className = `form-status span-all is-${kind}`;
  status.textContent = text;
  status.focus({ preventScroll: true });
  status.scrollIntoView({ block: "start", inline: "nearest" });
}

function validate(form) {
  clearForm(form);
  const text = messages();
  let first = null;
  const mark = (field, message) => {
    if (!message) return;
    showError(field, message);
    first = first || field;
  };
  form.querySelectorAll("input, textarea, select").forEach((field) => {
    if (field.type === "hidden" || field.disabled) return;
    if (field.type === "checkbox") {
      if (field.required && !field.checked) mark(field, text.robot);
      return;
    }
    if (field.type === "file") {
      const file = field.files && field.files[0];
      if (field.required && !file) mark(field, text.resume);
      else if (file && !/\.(pdf|docx?)$/i.test(file.name)) mark(field, text.resume);
      else if (file && file.size > 10 * 1024 * 1024) mark(field, text.resumeSize);
      return;
    }
    const value = field.value.trim();
    if (field.required && !value) mark(field, text[field.name] || text.summary);
    else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) mark(field, text.email);
    else if (field.name === "graduation" && value && !/^\d{4}$/.test(value)) mark(field, text.graduation);
  });
  if (first) {
    setStatus(form, "error", text.summary);
    first.focus();
    return false;
  }
  return true;
}

function payload(form) {
  const lines = [];
  const data = new FormData(form);
  data.forEach((value, key) => {
    if (value instanceof File) lines.push(`Resume file to attach: ${value.name}`);
    else if (key !== "not_robot") lines.push(`${key}: ${value}`);
  });
  return lines.join("\n");
}

function stampContact(form) {
  const started = form.querySelector('[name="started_at"]');
  if (!started) return;
  const now = Math.floor(Date.now() / 1000);
  const current = Number(started.value);
  if (!current) started.value = String(now);
  else if (now - current > 7000) started.value = String(now - 3);
}

function bindMailto(form, subjectKey) {
  const file = form.querySelector('input[type="file"]');
  const chosen = form.querySelector(".file-name");
  file?.addEventListener("change", () => {
    if (chosen) chosen.textContent = file.files && file.files[0] ? file.files[0].name : "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate(form)) return;
    const text = messages();
    const body = encodeURIComponent(payload(form));
    const href = `mailto:info@thinkinnovnexgen.com?subject=${encodeURIComponent(text[subjectKey])}&body=${body}`;
    setStatus(form, "success", `${text.sent} ${text.fallback}`);
    window.location.href = href;
  });
}

function bindContact(form) {
  stampContact(form);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    stampContact(form);
    if (!validate(form)) return;
    const text = messages();
    const lang = form.querySelector('[name="lang"]');
    if (lang) lang.value = document.documentElement.lang === "ja" ? "ja" : "en";
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = true;
    const data = new FormData(form);
    fetch(form.action || "contact.php", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
      credentials: "same-origin"
    }).then(async (response) => {
      if (response.status === 404) {
        setStatus(form, "error", text.contactPreview);
        return;
      }
      const payloadJson = await response.json().catch(() => null);
      if (!payloadJson) {
        setStatus(form, "error", text.contactPreview);
        return;
      }
      if (payloadJson.ok) {
        setStatus(form, "success", payloadJson.message || text.contactSent);
        form.reset();
        stampContact(form);
        return;
      }
      if (payloadJson.fields) {
        Object.entries(payloadJson.fields).forEach(([name, message]) => {
          const field = form.elements.namedItem(name);
          if (field && !field.disabled) showError(field, message);
        });
      }
      setStatus(form, "error", payloadJson.message || text.contactFailed);
    }).catch(() => {
      setStatus(form, "error", text.contactFailed);
    }).finally(() => {
      if (button) button.disabled = false;
    });
  });
}

document.querySelectorAll(".contact-form").forEach(bindContact);
document.querySelectorAll(".application-form").forEach((form) => bindMailto(form, "applySubject"));
