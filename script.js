const params = new URLSearchParams(window.location.search);
const suppliedName = params.get("name")?.trim();
const recipientName = suppliedName || "Mum & Nan";

document.querySelector("#recipient").textContent = recipientName;
document.querySelector("#invitation-recipient").textContent = recipientName;
document.title = `A Christmas message for ${recipientName}`;

const revealButton = document.querySelector("#reveal-button");
const revealSection = document.querySelector("#reveal");

revealButton.addEventListener("click", () => {
  revealSection.hidden = false;
  revealButton.setAttribute("aria-expanded", "true");
  revealButton.disabled = true;
  revealButton.querySelector("span:nth-child(2)").textContent = "TRANSMISSION DECRYPTED";
  revealSection.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelector("#reveal-title").setAttribute("tabindex", "-1");
  document.querySelector("#reveal-title").focus({ preventScroll: true });
});
