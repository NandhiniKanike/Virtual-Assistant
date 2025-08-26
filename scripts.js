

let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

// ✅ Speak function
function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  text_speak.lang = "en-GB";
  window.speechSynthesis.speak(text_speak);
}

// ✅ Greeting
function wishMe() {
  let day = new Date();
  let hours = day.getHours();
  if (hours >= 0 && hours < 12) {
    speak("Good Morning");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon");
  } else {
    speak("Good Evening");
  }
}

// ✅ Speech Recognition
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();
recognition.continuous = true;   // keeps listening
recognition.interimResults = false;

// ✅ When speech is recognized
recognition.onresult = (event) => {
  let transcript = event.results[event.results.length - 1][0].transcript;
  content.innerText = "You said: " + transcript;
  takeCommand(transcript.toLowerCase());
};

// ✅ Restart recognition automatically if stopped
recognition.onend = () => {
  recognition.start();
};

// ✅ Button click
btn.addEventListener("click", () => {
  recognition.start();
  btn.style.display = "none";
  voice.style.display = "block";
  wishMe();
});

// ✅ Commands
function takeCommand(message) {
  if (message.includes("hello")) {
    speak("Hello, how can I help you?");
  } 
  else if (message.includes("who are you")) {
    speak("I am a virtual assistant, created by Nandhini");
  } 
  else if (message.includes("open youtube")) {
    speak("Opening YouTube....");
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (message.includes("open google")) {
    speak("Opening Google....");
    window.open("https://www.google.com", "_blank");
  } 
  else if (message.includes("open facebook")) {
    speak("Opening Facebook....");
    window.open("https://www.facebook.com", "_blank");
  } 
  else if (message.includes("open instagram")) {
    speak("Opening Instagram....");
    window.open("https://www.instagram.com", "_blank");
  } 
  else if (message.includes("open whatsapp")) {
    speak("Opening WhatsApp...");
    window.open("https://web.whatsapp.com", "_blank");
  } 
  else if (message.includes("time")) {
    let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
    speak("The time is " + time);
  } 
  else if (message.includes("date")) {
    let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" });
    speak("Today's date is " + date);
  } 
  else {
    let finalText = "This is what I found on the internet regarding " + message.replace("baby", "");
    speak(finalText);
    window.open(`https://www.google.com/search?q=${message.replace("baby","")}`, "_blank");
  }
}
