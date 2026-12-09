// Simple client-side password screen. This is not secure authentication.
const SITE_PASSWORD = "niya20";
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("sitePassword");
const passwordError = document.getElementById("passwordError");
const passwordScreen = document.getElementById("passwordScreen");
const protectedSite = document.getElementById("protectedSite");

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === SITE_PASSWORD) {
    passwordScreen.hidden = true;
    protectedSite.hidden = false;
  } else {
    passwordError.textContent = "That password doesn't match. Try again.";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

// Birthday surprise interactions
const surpriseDialog = document.getElementById("surpriseDialog");
document.getElementById("openNote").addEventListener("click", () => {
  if (typeof surpriseDialog.showModal === "function") surpriseDialog.showModal();
});
document.getElementById("closeDialog").addEventListener("click", () => surpriseDialog.close());
document.getElementById("backToMemories").addEventListener("click", () => {
  surpriseDialog.close();
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
});
surpriseDialog.addEventListener("click", (event) => {
  if (event.target === surpriseDialog) surpriseDialog.close();
});
