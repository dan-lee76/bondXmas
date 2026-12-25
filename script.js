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
const calendarButton = document.querySelector("#calendar-button");
const calendarStatus = document.querySelector("#calendar-status");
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

function escapeCalendarText(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

calendarButton.addEventListener("click", () => {
  const timestamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
  const calendarLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Christmas Bureau//Bond Night Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:music-of-james-bond-20271102@bondxmas",
    `DTSTAMP:${timestamp}`,
    "DTSTART:20271102T190000Z",
    "DTEND:20271102T210000Z",
    `SUMMARY:${escapeCalendarText("Music of James Bond at Royal Albert Hall")}`,
    `LOCATION:${escapeCalendarText("Royal Albert Hall, Kensington Gore, London SW7 2AP")}`,
    `DESCRIPTION:${escapeCalendarText("Christmas gift: Music of James Bond at Royal Albert Hall. London local time. Calendar end time is an estimate (2 hours).")}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  const calendarFile = new Blob([calendarLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const calendarUrl = URL.createObjectURL(calendarFile);
  const downloadLink = document.createElement("a");

  downloadLink.href = calendarUrl;
  downloadLink.download = "music-of-james-bond-royal-albert-hall.ics";
  downloadLink.hidden = true;
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(calendarUrl), 1000);
  calendarStatus.textContent = "Calendar file downloaded. Open it to add the event.";
});
