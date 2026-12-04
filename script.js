// VARIABLE:
// Tracks Enos's current resilience score (starts at 50 out of 100)
let resilience = 50;

// VARIABLE:
// Tracks how many times the user has vented to Enos
let ventCount = 0;

// VARIABLE:
// Tracks whether the 100% celebration pop-up has already been shown once
let hasCelebrated100 = false;

// VARIABLE:
// Stores which feeling button the user clicked ("Happy", "Sad", "Stressed", "Mad", or "")
let selectedFeeling = "";

// OBJECT:
// Stores a matching quote, supportive feedback, and self-care prompt for each of the 4 feelings
const feelingQuotes = {
  Happy: {
    quote: "\"Happiness grows when you pause to notice the good moments.\" — Enos",
    reply: "I love hearing that you're feeling happy! Celebrating wins—big or small—builds real resilience.",
    selfCare: "Self-Care Prompt: Write down or remember what made today good so you can look back on it later."
  },
  Sad: {
    quote: "\"Even the heaviest rainstorms eventually clear up for the sun.\" — Enos",
    reply: "It's completely okay to feel sad. Letting yourself feel it instead of bottling it up takes courage.",
    selfCare: "Self-Care Prompt: Be gentle with yourself today—listen to a comforting song or talk to someone you trust."
  },
  Stressed: {
    quote: "\"You don't have to climb the whole mountain today—just take the next small step.\" — Enos",
    reply: "Feeling stressed means you care, even when things feel like a lot right now.",
    selfCare: "Self-Care Prompt: Take 3 slow deep breaths, drink some water, and focus on just one task at a time."
  },
  Mad: {
    quote: "\"Take a breath before you roar—your calm is your superpower.\" — Enos",
    reply: "Feeling mad is a normal signal that something felt unfair or frustrating.",
    selfCare: "Self-Care Prompt: Step away for 5 minutes, unclench your shoulders, and let the heat cool down before reacting."
  }
};

// ARRAY:
// Extra keyword checks for specific details typed into the text box
const supportPrompts = [
  {
    keywords: ["math", "science", "english", "history", "test", "quiz", "exam", "homework", "grade", "grades", "class", "teacher", "school"],
    reply: "Schoolwork and grades can put a lot of pressure on you.",
    selfCare: "Self-Care Prompt: Try a 10-minute focus timer on one small part, then take a quick water break."
  },
  {
    keywords: ["tired", "sleep", "exhausted", "up late", "drained"],
    reply: "Being exhausted makes every emotion feel twice as strong.",
    selfCare: "Self-Care Prompt: Give your brain a break from screens 20 minutes earlier tonight."
  },
  {
    keywords: ["friend", "friends", "bestie", "argue", "argument", "fight", "drama", "left out"],
    reply: "Navigating friend drama or conflict really hurts when you care about people.",
    selfCare: "Self-Care Prompt: Take a few deep breaths before texting back, or write down what you wish you could say."
  },
  {
    keywords: ["mom", "dad", "parents", "family", "brother", "sister", "home"],
    reply: "Tension at home or with family is draining because you can't easily step away.",
    selfCare: "Self-Care Prompt: Find a quiet spot for 10 minutes with headphones or a notebook to recharge."
  }
];

// FUNCTION:
// Runs when the user clicks Happy, Sad, Stressed, or Mad above the text box
function selectFeeling(feeling) {
  selectedFeeling = feeling;

  // Removes the "selected" highlight from all 4 feeling buttons
  let allButtons = document.querySelectorAll(".feeling-btn");
  for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].classList.remove("selected");
  }

  // Highlights the button that was just clicked
  let activeBtn = document.getElementById("btn-" + feeling);
  if (activeBtn) {
    activeBtn.classList.add("selected");
  }

  // Updates placeholder text to invite the user to add details below
  document.getElementById("ventInput").placeholder =
    "Feeling " + feeling.toLowerCase() + "? Add more details here if you want...";
}

// FUNCTION:
// Updates the meter bar, percentage number, vent counter, Enos's mood, and formatted reply lines
function updateScreen(messageHtml) {
  if (resilience > 100) {
    resilience = 100;
  }

  // Updates the vertical meter bar height, percentage, and vent counter
  document.getElementById("resilienceFill").style.height = resilience + "%";
  document.getElementById("resilienceValue").textContent = resilience;
  document.getElementById("ventCountValue").textContent = ventCount;

  let moodText = document.getElementById("moodDisplay");
  let speechText = document.getElementById("dinoSpeech");

  if (resilience >= 80) {
    moodText.textContent = "Super Resilient!";
    speechText.textContent = '"Rawr! Keep talking whenever you need—I\'m always listening!"';
  } else if (resilience >= 60) {
    moodText.textContent = "Supported";
    speechText.textContent = '"Rawr! I hear you, and I\'m right here with you."';
  } else {
    moodText.textContent = "Listening";
    speechText.textContent = '"Pick a feeling or type what\'s on your mind!"';
  }

  // Displays Enos's broken-up lines inside the reply box
  document.getElementById("eventLog").innerHTML = messageHtml;

  // Shows the 100% milestone pop-up the first time they reach 100%, while still letting them keep venting
  if (resilience === 100 && !hasCelebrated100) {
    hasCelebrated100 = true;
    document.getElementById("modalTitle").textContent = "🎉 100% Resilient!";
    document.getElementById("modalMessage").textContent =
      "You opened up " + ventCount + " times and built Enos's resilience to 100%! You can keep venting as much as you want.";
    document.getElementById("modalRealLife").textContent =
      "Real-Life Resilience: Naming your emotions (Happy, Sad, Stressed, or Mad) and talking things out helps your brain process stress calmly.";
    document.getElementById("endModal").style.display = "flex";
  }
}

// FUNCTION:
// Allows unlimited venting and breaks Enos's response into short, easy-to-read lines
function ventToEnos() {
  let inputBox = document.getElementById("ventInput");
  let userText = inputBox.value.trim();

  // Requires at least a feeling button OR typed text
  if (selectedFeeling === "" && userText === "") {
    updateScreen('<p class="reply-line"><strong>🦖 Enos tilts his head:</strong> Tap a feeling button above or type what\'s on your mind first!</p>');
    return;
  }

  let lowerText = userText.toLowerCase();

  // Auto-detects feeling from typed text if the user didn't click a button first
  if (selectedFeeling === "") {
    if (lowerText.includes("happy") || lowerText.includes("excited") || lowerText.includes("good") || lowerText.includes("great")) {
      selectedFeeling = "Happy";
    } else if (lowerText.includes("sad") || lowerText.includes("cry") || lowerText.includes("down") || lowerText.includes("lonely")) {
      selectedFeeling = "Sad";
    } else if (lowerText.includes("mad") || lowerText.includes("angry") || lowerText.includes("furious") || lowerText.includes("annoyed")) {
      selectedFeeling = "Mad";
    } else {
      selectedFeeling = "Stressed";
    }
  }

  // Gets the matching quote, reply, and self-care prompt for the chosen feeling
  let feelingData = feelingQuotes[selectedFeeling];
  let chosenQuote = feelingData.quote;
  let chosenReply = feelingData.reply;
  let chosenSelfCare = feelingData.selfCare;

  // Checks if the typed text also mentions a specific topic (school, sleep, friends, family)
  let matchedWord = "";
  for (let i = 0; i < supportPrompts.length; i++) {
    let group = supportPrompts[i];
    for (let j = 0; j < group.keywords.length; j++) {
      if (lowerText.includes(group.keywords[j])) {
        matchedWord = group.keywords[j];
        chosenReply = group.reply;
        chosenSelfCare = group.selfCare;
        break;
      }
    }
    if (matchedWord !== "") {
      break;
    }
  }

  // Scales the resilience boost based on how much the user shared (.length)
  let boost = 5;
  if (userText.length >= 60) {
    boost = 15;
  } else if (userText.length >= 20) {
    boost = 10;
  }

  // Adds to resilience and increases the vent counter by 1
  resilience = resilience + boost;
  ventCount = ventCount + 1;

  // Builds Enos's header
  let header = "🦖 Enos (" + selectedFeeling + ")";
  if (matchedWord !== "") {
    header = "🦖 Enos (" + selectedFeeling + " about \"" + matchedWord + "\")";
  }

  // Breaks Enos's response into 4 short, separate lines instead of one big paragraph
  let formattedResponse =
    '<p class="reply-line"><strong>' + header + ':</strong> <em>' + chosenQuote + '</em></p>' +
    '<p class="reply-line">' + chosenReply + '</p>' +
    '<p class="reply-line">💡 <strong>' + chosenSelfCare + '</strong></p>' +
    '<p class="reply-line">🌱 <strong>+' + boost + ' Resilience</strong></p>';

  // Resets the input box and button highlight so the user can vent again right away
  inputBox.value = "";
  inputBox.placeholder = "Add to your feeling here... Enos is listening.";
  selectedFeeling = "";

  let allButtons = document.querySelectorAll(".feeling-btn");
  for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].classList.remove("selected");
  }

  updateScreen(formattedResponse);
}

// FUNCTION:
// Closes the milestone pop-up card so the user can keep venting
function restartGame() {
  document.getElementById("endModal").style.display = "none";
  updateScreen('<p class="reply-line"><strong>🦖 Enos is still listening!</strong> Feel free to keep talking whenever you want.</p>');
}