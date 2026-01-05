chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "AUTOFILL") {
    try {
      autofillForm();
    } catch (error) {
      console.warn("Autofill error:", error);
    }
  }
});

function autofillForm() {
  const userData = {
    name: "Omkar Ambavkar",
    email: "omkarambavkar12@gmail.com",
    phone: "9324863013",
    skills: "JavaScript, HTML, CSS"
  };

  const fields = document.querySelectorAll("input, textarea");

  fields.forEach((field) => {
    if (field.disabled || field.readOnly) return;

    const name = (field.name || "").toLowerCase();
    const id = (field.id || "").toLowerCase();
    const placeholder = (field.placeholder || "").toLowerCase();

    if (name.includes("name") || id.includes("name")) {
      field.value = userData.name;
    } 
    else if (name.includes("email") || id.includes("email")) {
      field.value = userData.email;
    } 
    else if (name.includes("phone") || id.includes("phone")) {
      field.value = userData.phone;
    } 
    else if (
      name.includes("skill") ||
      name.includes("experience") ||
      placeholder.includes("skill") ||
      placeholder.includes("experience")
    ) {
      field.value = userData.skills;
    }
  });
}
