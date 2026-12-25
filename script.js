const params = new URLSearchParams(window.location.search);
const suppliedName = params.get("name")?.trim();
const recipientName = suppliedName || "Mum & Nan";

document.querySelector("#recipient").textContent = recipientName;
document.querySelector("#invitation-recipient").textContent = recipientName;
document.title = `A Christmas message for ${recipientName}`;

const decryptForm = document.querySelector("#decrypt-form");
const accessCode = document.querySelector("#access-code");
const codeFeedback = document.querySelector("#code-feedback");
const revealButton = document.querySelector("#reveal-button");
const revealSection = document.querySelector("#reveal");
const decryptionCode = "354";

accessCode.addEventListener("input", () => {
  accessCode.removeAttribute("aria-invalid");
  codeFeedback.textContent = "";
  codeFeedback.classList.remove("is-error", "is-success");
});

decryptForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!decryptForm.reportValidity()) return;

  if (accessCode.value !== decryptionCode) {
    accessCode.setAttribute("aria-invalid", "true");
    codeFeedback.textContent = "Access denied. Recheck the clue and try again.";
    codeFeedback.classList.add("is-error");
    accessCode.focus();
    return;
  }

  codeFeedback.textContent = "Code accepted. Mission unlocked.";
  codeFeedback.classList.add("is-success");
  revealSection.hidden = false;
  revealButton.setAttribute("aria-expanded", "true");
  revealButton.disabled = true;
  revealButton.querySelector("span:nth-child(2)").textContent = "DECRYPTED";
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  revealSection.scrollIntoView({ behavior, block: "start" });
  document.querySelector("#reveal-title").setAttribute("tabindex", "-1");
  document.querySelector("#reveal-title").focus({ preventScroll: true });
});
