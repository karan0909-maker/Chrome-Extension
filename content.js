const USER_DATA = {
  fullName: "Karan Prajapati",
  email: "karanprajapati@gmail.com",
  phone: "9876543210",
  skills:
    "JavaScript, HTML, CSS, Bootstrap, React, Node.js, Express.js, MongoDB. Built responsive websites and worked on real-world projects."
};


function normalize(str = "") {
  return str.toLowerCase().replace(/\s+/g, " ").trim();
}

function setFieldValue(el, value) {
  if (!el) return;

  el.focus();
  el.value = value;

  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}


function getInputByLabelText(labelKeywords) {
  const labels = Array.from(document.querySelectorAll("label"));

  for (const label of labels) {
    const text = normalize(label.innerText);
    if (labelKeywords.some(k => text.includes(k))) {
      const forId = label.getAttribute("for");
      if (forId) {
        const el = document.getElementById(forId);
        if (el) return el;
      }
      
      const inside = label.querySelector("input, textarea");
      if (inside) return inside;
    }
  }
  return null;
}

// try find by input attributes
function getInputByAttributes(keywords) {
  const fields = Array.from(
    document.querySelectorAll("input, textarea")
  );

  for (const field of fields) {
    const attrs = normalize(
      (field.name || "") +
        " " +
        (field.id || "") +
        " " +
        (field.placeholder || "") +
        " " +
        (field.getAttribute("aria-label") || "") +
        " " +
        (field.autocomplete || "")
    );

    if (keywords.some(k => attrs.includes(k))) {
      return field;
    }
  }

  return null;
}

function autofill() {
  const nameField =
    getInputByLabelText(["full name", "name"]) ||
    getInputByAttributes(["full name", "fullname", "your name", "name"]);

  const emailField =
    getInputByLabelText(["email"]) ||
    getInputByAttributes(["email"]);

  const phoneField =
    getInputByLabelText(["phone", "mobile", "contact"]) ||
    getInputByAttributes(["phone", "mobile", "contact"]);

  const skillsField =
    getInputByLabelText(["skills", "experience"]) ||
    getInputByAttributes(["skills", "experience", "about", "summary"]) ||
    document.querySelector("textarea");

  setFieldValue(nameField, USER_DATA.fullName);
  setFieldValue(emailField, USER_DATA.email);
  setFieldValue(phoneField, USER_DATA.phone);
  setFieldValue(skillsField, USER_DATA.skills);

  [nameField, emailField, phoneField, skillsField].forEach((el) => {
    if (!el) return;
    el.style.outline = "2px solid #16a34a";
    el.style.outlineOffset = "2px";
  });
}

// Listen message from popup.js
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "AUTOFILL_FORM") {
    autofill();
  }
});
