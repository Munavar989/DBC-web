
if (!document.getElementById("chatbot-icon")) {
  document.body.insertAdjacentHTML("beforeend", `
    <div id="chatbot-icon">💬</div>

    <div id="chatbot-box">
      <div id="chatbot-header">
        DBC Assistant
        <span id="close-chat" style="cursor:pointer;">✖</span>
      </div>
      <div id="chatbot-messages"></div>
      <div id="chatbot-options"></div>
    </div>
  `);
}

const API_URL = "https://script.google.com/macros/s/AKfycbwRM3_uYU26WaPA9snKO4By3282oJpOnRNj2rhK7f9iqIx5C1QaQEQqt-jeK4GdDg3d/exec";

let user = {};
let confusedCount = 0;
let chatStarted = false;

const icon = document.getElementById("chatbot-icon");
const box = document.getElementById("chatbot-box");

icon.onclick = () => {
  box.classList.toggle("open");
  if (!chatStarted) startChat();
};

document.getElementById("close-chat").onclick = () => {
  box.classList.remove("open");
  chatStarted = false;
};

function startChat() {
  chatStarted = true;
  confusedCount = 0;
  user = {};
  messages().innerHTML = "";
  options().innerHTML = "";

  bot("Hi 👋 Welcome to The DBC Corporation!");
  bot("How can I help you today?");

  showOptions([
    "Custom Software Development",
    "Website & App Development",
    "Strategic Business Consultation",
    "I’m not sure / I’m confused"
  ]);
}

function showOptions(arr) {
  options().innerHTML = "";
  arr.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => handleOption(opt);
    options().appendChild(btn);
  });
}

function handleOption(choice) {
  userMsg(choice);
  options().innerHTML = "";

  if (choice.includes("confused")) {
    confusedCount++;
    if (confusedCount === 1) {
      bot("Here’s what we offer:");
      bot("• Custom Software Development");
      bot("• Website & App Development");
      bot("• Strategic Business Consultation");
      showOptions([
        "Custom Software Development",
        "Website & App Development",
        "Strategic Business Consultation"
      ]);
    } else {
      bot("Tell me briefly what you need 👇");
      askInput("message");
    }
    return;
  }

  user.service = choice;
  bot("May I know your full name?");
  askInput("fullName");
}

function askInput(field) {
  const input = document.createElement("input");
  input.className = "chat-input";
  input.placeholder = "Type and press Enter";

  input.onkeydown = e => {
    if (e.key !== "Enter") return;
    const val = input.value.trim();
    if (!val) return;

    if (field === "phone" && !/^[6-9]\d{9}$/.test(val)) {
      showError("Enter a valid 10-digit mobile number");
      input.value = "";
      return;
    }

    user[field] = val;
    userMsg(val);
    input.remove();
    nextStep(field);
  };

  messages().appendChild(input);
  input.focus();
}

function nextStep(field) {
  if (field === "fullName") {
    bot("Your email?");
    askInput("email");
  } else if (field === "email") {
    bot("Your phone number?");
    askInput("phone");
  } else if (field === "phone") {
    submitData();
  }
}

function submitData() {
  bot("Thank you! We’ll contact you soon.");

  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(user)
  });
}

function bot(text) {
  messages().innerHTML += `<div class="bot">${text}</div>`;
}

function userMsg(text) {
  messages().innerHTML += `<div class="user">${text}</div>`;
}

function messages() {
  return document.getElementById("chatbot-messages");
}

function options() {
  return document.getElementById("chatbot-options");
}

function showError(text) {
  const e = document.createElement("div");
  e.className = "input-error";
  e.textContent = text;
  messages().appendChild(e);
}
