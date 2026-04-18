const apiText = document.getElementById("api-text");
const fetchBtn = document.getElementById("fetch-btn");
const noteInput = document.getElementById("note-input");
const saveBtn = document.getElementById("save-btn");
const statusMsg = document.getElementById("status-msg");

// Array of inspirational quotes
const quotes = [
    "🌱 \"Small steps each day build big change.\"",
    "🌞 \"Start with gratitude, end with peace.\"",
    "💡 \"Your ideas matter—share them boldly.\"",
    "🌊 \"Flow with challenges, don’t fight them.\"",
    "🔑 \"Consistency unlocks doors that talent alone cannot.\"",
    "🌸 \"Kindness is never wasted—it always grows.\"",
    "🚀 \"Progress, not perfection, fuels success.\"",
    "🔥 \"Your passion is your power—ignite it daily.\"",
    "🌍 \"Impact begins with one thoughtful action.\"",
    "✨ \"Believe in your potential—it’s greater than you think.\""
];

// Load from LocalStorage
const savedNote = localStorage.getItem("userNote");
if (savedNote) noteInput.value = savedNote;

// Get random inspiration
function getDailyTask() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    apiText.innerText = quotes[randomIndex];
}

// Save to LocalStorage
function saveNote() {
    localStorage.setItem("userNote", noteInput.value);
    statusMsg.innerText = "Saved!";
    setTimeout(() => {
    statusMsg.innerText = "";
    }, 2000);
}

fetchBtn.addEventListener("click", getDailyTask);
saveBtn.addEventListener("click", saveNote);