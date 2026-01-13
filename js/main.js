const output = document.getElementById("output");
const lastInfo = document.getElementById("lastInfo");
const altFlag = document.getElementById("alt");
const ctrlFlag = document.getElementById("ctrl");
const shiftFlag = document.getElementById("shift");
const metaFlag = document.getElementById("meta");
const capsFlag = document.getElementById("caps");
const MODIFIERS = new Set(["Shift", "Control", "Alt", "Meta"]);

function shouldLogKeydown(event) {
  if (MODIFIERS.has(event.key) && event.repeat) return false;
  return true;
}

function appendOutput(text) {
  output.value += text + "\n";
  output.scrollTop = output.scrollHeight;
}

function toggleFlag(element, isActive, label) {
  element.classList.toggle("on", isActive);
  element.textContent = `${label}: ${isActive ? "ON" : "OFF"}`;
}

function updateModifierFlags(event) {
  toggleFlag(altFlag, event.altKey, "Alt");
  toggleFlag(ctrlFlag, event.ctrlKey, "Ctrl");
  toggleFlag(shiftFlag, event.shiftKey, "Shift");
  toggleFlag(metaFlag, event.metaKey, "Meta");
  toggleFlag(capsFlag, event.getModifierState("CapsLock"), "CapsLock");
}

function displayKey(key) {
  if (key === " ") return "Space";
  return key;
}

function getAsciiValue(key) {
  if (key.length === 1) {
    return key.charCodeAt(0);
  }
  return null;
}

function logEvent(type, event) {
  const keyLabel = displayKey(event.key);
  const ascii = getAsciiValue(event.key);
  const asciiText = ascii !== null ? ascii : "N/A";

  appendOutput(
    `${type}: key="${keyLabel}", code="${event.code}", ascii=${asciiText}`
  );
}

window.addEventListener("keydown", (event) => {
  updateModifierFlags(event);

  if (!shouldLogKeydown(event)) return;

  logEvent("Keydown", event);

  const keyLabel = displayKey(event.key);
  const ascii = getAsciiValue(event.key);
  const asciiText = ascii !== null ? ascii : "N/A";
  lastInfo.textContent = `Last key: "${keyLabel}" | code="${event.code}" | ascii=${asciiText}`;
});
window.addEventListener("keyup", (event) => {
  logEvent("Keyup", event);
  updateModifierFlags(event);
});
