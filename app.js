/* -------------------------------------------------------------
 * LDA Typing Core Application Logic
 * Event handling, custom caret calculations, synthesizers, and statistics
 * ------------------------------------------------------------- */

// --- Constants & Data Sets ---
const ENGLISH_WORDS = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "I", "it", "for", "not", "on", "with", 
  "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", 
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up", "out", "if", 
  "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time", "no", "just", 
  "him", "know", "take", "people", "into", "year", "your", "good", "some", "could", "them", "see", 
  "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", "also", "back", 
  "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", "new", "want", "because", 
  "any", "these", "give", "day", "most", "us", "are", "was", "were", "been", "has", "had", "more", 
  "here", "write", "our", "sent", "world", "life", "hand", "part", "child", "eye", "woman", "place", 
  "case", "week", "company", "system", "program", "question", "number", "point", "home", "water", 
  "room", "mother", "area", "money", "story", "fact", "month", "lot", "right", "study", "book", "eye", 
  "job", "word", "business", "issue", "side", "kind", "head", "house", "service", "friend", "father", 
  "power", "hour", "game", "line", "end", "member", "law", "car", "city", "community", "name", "idea", 
  "kid", "body", "information", "back", "parent", "face", "others", "level", "office", "door", "health", 
  "person", "art", "war", "history", "party", "result", "change", "morning", "reason", "research", 
  "girl", "guy", "moment", "air", "teacher", "force", "education"
];

const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", author: "Emerson" },
  { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving them.", author: "Zig Ziglar" },
  { text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle Onassis" }
];

const CODE_FRAGMENTS = [
  "const unique = Array.from(new Set(arr));",
  "document.addEventListener('keydown', (e) => { return; });",
  "const response = await fetch('/api/v1/users');",
  "function debounce(func, wait) { let timeout; }",
  "margin: 0 auto; display: flex; align-items: center;",
  "export default function main() { return <div />; }",
  "pip install --upgrade numpy pandas scikit-learn",
  "git commit -m 'feat: implement smooth sliding caret'",
  "const [data, setData] = useState(null);",
  "flex-grow: 1; justify-content: space-between;",
  "for (let i = 0; i < array.length; i++) { }",
  "const root = ReactDOM.createRoot(document.getElementById('root'));"
];

const MARKETING_TEXTS = [
  "Digital marketing leverages search engine optimization and targeted social media campaigns, driving organic website traffic.",
  "Content marketing's focus is on creating valuable, consistent material to attract and retain a clearly defined audience.",
  "Conversion rate optimization uses detailed analytics and A/B testing, maximizing the percentage of active customers.",
  "Email marketing remains one of the highest return-on-investment channels, nurturing leads and retaining client loyalty.",
  "Search engine marketing relies on pay-per-click advertising, displaying ads to users searching for relevant terms.",
  "An effective marketing funnel guides potential customers, starting from initial brand awareness down to the final purchase.",
  "Social media's algorithms favor high user engagement, which means brands must create interactive, visually appealing content.",
  "Brand positioning defines how a company differentiates its services, standing out from competitors in the minds of target users.",
  "Data-driven marketing decisions rely on key performance indicators, like customer acquisition cost and lifetime value metrics.",
  "Influencer marketing collaborates with key content creators, building authentic trust within highly targeted niche communities.",
  "Retargeting campaigns display personalized advertisements to users who previously visited a landing page, but did not convert.",
  "Local search engine optimization helps brick-and-mortar stores, appearing in nearby search queries and map listings.",
  "Marketing automation tools streamline lead scoring protocols, email sequencing, and customer relationship management.",
  "A buyer's persona is a semi-fictional representation of an ideal customer, based on market research and demographic data.",
  "Product-led growth strategies utilize the product itself, making it the primary driver of customer acquisition.",
  "Native advertising blends seamlessly with surrounding editorial content, improving click-through rates and brand trust.",
  "Affiliate marketing networks reward external partners, generating high-quality traffic and sales through referral links.",
  "Public relations campaigns manage brand reputation, securing earned media coverage across authoritative industry journals.",
  "Video marketing campaigns on popular platforms capture consumer attention quickly, using engaging visual storytelling.",
  "SaaS marketing highlights product utility, user reviews, and case studies, decreasing churn rates and boosting subscription trials.",
  "Brand equity represents the value premium that a company generates, especially when compared to a generic competitor.",
  "Customer journey mapping tracks the complete roadmap of interactions, following a consumer's path across multiple channels.",
  "Copywriting for landing pages needs clear headlines, persuasive benefit statements, and compelling calls to action.",
  "Market segmentation divides a broad consumer market into sub-groups, based on shared demographics, behavior, or psychographics.",
  "Omnichannel marketing creates a seamless shopping experience, connecting mobile, desktop, physical stores, and social apps.",
  "Viral marketing aims to inspire consumers to share promotional messages with friends, leading to exponential brand growth.",
  "Competitive analysis involves researching competitor sales, marketing methods, and product features to identify market gaps.",
  "Growth hacking focuses on low-cost, creative alternatives to traditional marketing, rapidly scaling startups and new products.",
  "Return on ad spend is a key metric, measuring the effectiveness of digital advertising campaigns and budget allocations.",
  "User-generated content acts as powerful social proof, building brand credibility and driving peer-to-peer conversions.",
  "Account-based marketing focuses sales and marketing resources, targeting a specific set of high-value accounts."
];

// --- State Variables ---
let wordsList = [];
let typedWordsHistory = [];
let currentWordIndex = 0;
let currentLetterIndex = 0;

let testActive = false;
let testFinished = false;
let startTime = null;
let timerInterval = null;
let timeElapsed = 0; // seconds
let timeLeft = 60; // seconds remaining (for time mode)

// For detailed WPM/Accuracy tracking
let keystrokesCorrect = 0;
let keystrokesIncorrect = 0;
let totalKeystrokes = 0;
let errorsHistoryCount = 0; // Cumulative error count for accuracy calculations

// Chart timeline storage (second-by-second)
let secondStats = [];

// Configuration variables
let testMode = 'time'; // 'time' or 'words-count'
let testLimit = 60; // default 60 seconds
let testType = 'words'; // 'words', 'quotes', 'code'

// Utilities
let soundType = 'clicky'; // 'clicky', 'thocky', 'beep', 'off'
let soundContext = null;
let caretBlinkTimeout = null;

// Chart instance
let statsChartInstance = null;

// --- DOM Elements ---
const wordsContainer = document.getElementById('words-container');
const caret = document.getElementById('caret');
const typingInput = document.getElementById('typing-input');
const liveInfo = document.getElementById('live-info');
const timerDisplay = document.querySelector('.timer-display');
const liveWpmDisplay = document.querySelector('.live-wpm-display');
const resetBtn = document.getElementById('reset-btn');
const testWrapper = document.getElementById('test-wrapper');
const resultsWrapper = document.getElementById('results-wrapper');
const resultsRestartBtn = document.getElementById('results-restart-btn');
const saveResultBtn = document.getElementById('save-result-btn');
const abortBtn = document.getElementById('abort-btn');

// Config Bar buttons
const configTypeGroup = document.getElementById('config-type');
const configModeGroup = document.getElementById('config-mode');
const configLimitGroup = document.getElementById('config-limit');

// Sound & Theme UI
const soundToggle = document.getElementById('sound-toggle');
const soundLabel = document.getElementById('sound-label');
const themeMenuTrigger = document.getElementById('theme-menu-trigger');
const themeDropdown = document.getElementById('theme-dropdown');
const themeNameDisplay = document.querySelector('.theme-name-display');
const themeOptions = document.querySelectorAll('.theme-option');

// History & Shortcuts Modals
const historyBtn = document.getElementById('history-btn');
const historyModal = document.getElementById('history-modal');
const closeHistoryBtn = document.getElementById('close-history-modal');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const historyTableBody = document.getElementById('history-table-body');
const viewHistoryFromResults = document.getElementById('stats-view-history');

const openShortcutsBtn = document.getElementById('open-shortcuts');
const shortcutsModal = document.getElementById('shortcuts-modal');
const closeShortcutsBtn = document.getElementById('close-shortcuts-modal');

const customLimitModal = document.getElementById('custom-limit-modal');
const closeCustomLimitBtn = document.getElementById('close-custom-limit-modal');
const customLimitInput = document.getElementById('custom-limit-input');
const customLimitSuffix = document.getElementById('custom-limit-suffix');
const applyCustomLimitBtn = document.getElementById('apply-custom-limit-btn');
const customLimitTimePresets = document.getElementById('custom-limit-time-presets');
const presetMinutesBtns = document.querySelectorAll('.preset-btn');

// Result Metric Displays
const resWpm = document.getElementById('res-wpm');
const resRawWpm = document.getElementById('res-raw-wpm');
const resAccuracy = document.getElementById('res-accuracy');
const resTypos = document.getElementById('res-typos');
const resTime = document.getElementById('res-time');
const resCharacters = document.getElementById('res-characters');
const resConsistency = document.getElementById('res-consistency');
const resMode = document.getElementById('res-mode');

// Summary historical displays
const histAvgWpm = document.getElementById('hist-avg-wpm');
const histAvgAcc = document.getElementById('hist-avg-acc');
const histTotalTests = document.getElementById('hist-total-tests');

// --- Event Listeners Initialization ---

function initEvents() {
  // Input handling
  typingInput.addEventListener('input', handleTypingInput);
  typingInput.addEventListener('keydown', handleSpecialKeys);
  typingInput.addEventListener('focus', () => {
    document.body.classList.remove('out-of-focus');
    resetCaretBlinking();
  });
  typingInput.addEventListener('blur', () => {
    // Keep out of focus style if the test is active, but only if modals are not open
    if (!historyModal.classList.contains('hidden') || !shortcutsModal.classList.contains('hidden')) {
      return;
    }
    document.body.classList.add('out-of-focus');
  });

  // Focus redirection
  document.getElementById('words-wrapper').addEventListener('click', () => {
    typingInput.focus();
  });

  // Logo click to reset test
  const logoSec = document.getElementById('logo-section');
  if (logoSec) {
    logoSec.addEventListener('click', () => {
      resetTest();
    });
  }

  // Global document click to capture clicks away from typing input
  document.addEventListener('click', (e) => {
    // If user clicks in theme selector, don't close theme menu immediately (handled by toggle)
    if (!themeMenuTrigger.contains(e.target) && !themeDropdown.contains(e.target)) {
      themeDropdown.classList.remove('show');
    }
  });

  // Global keydown to refocus on active keypresses
  document.addEventListener('keydown', (e) => {
    // If a modal is open, let the modal handle keyboard interactions
    if (!historyModal.classList.contains('hidden') || !shortcutsModal.classList.contains('hidden') || !customLimitModal.classList.contains('hidden')) {
      return;
    }
    
    // Ignore modifier keys
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    
    // Quick Reset keys shortcut: Tab + Enter
    if (e.key === 'Tab') {
      e.preventDefault();
      // Listen for next Enter key
      const resetShortcutHandler = (enterEvent) => {
        if (enterEvent.key === 'Enter') {
          enterEvent.preventDefault();
          resetTest();
          document.removeEventListener('keydown', resetShortcutHandler);
        }
      };
      document.addEventListener('keydown', resetShortcutHandler, { once: true });
      // Clear safety timer for this keydown
      setTimeout(() => document.removeEventListener('keydown', resetShortcutHandler), 1000);
      return;
    }

    // Escape resets test
    if (e.key === 'Escape') {
      e.preventDefault();
      resetTest();
      return;
    }

    // Refocus text field and prevent character swallowing on initial focus keystroke
    if (document.activeElement !== typingInput) {
      typingInput.focus();
      if (e.key.length === 1 && e.key !== ' ') {
        e.preventDefault();
        typingInput.value += e.key;
        typingInput.dispatchEvent(new Event('input'));
      }
    }
  });

  // Configuration Bar Handlers
  configTypeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.config-btn');
    if (!btn) return;
    configTypeGroup.querySelector('.config-btn.active').classList.remove('active');
    btn.classList.add('active');
    testType = btn.dataset.type;
    resetTest();
  });

  configModeGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.config-btn');
    if (!btn) return;
    configModeGroup.querySelector('.config-btn.active').classList.remove('active');
    btn.classList.add('active');
    testMode = btn.dataset.mode;
    
    // Rebuild limits display
    buildLimitConfigOptions();
    resetTest();
  });

  configLimitGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.config-btn');
    if (!btn) return;
    
    // Handle custom limit modal open
    if (btn.id === 'custom-limit-btn') {
      if (testMode === 'time') {
        customLimitTimePresets.style.display = 'block';
        customLimitSuffix.textContent = 'seconds';
        customLimitInput.placeholder = 'e.g. 45';
        
        // Highlight active preset button if current limit matches minutes
        presetMinutesBtns.forEach(pBtn => {
          const minsVal = parseInt(pBtn.dataset.minutes);
          if (minsVal * 60 === testLimit) {
            pBtn.classList.add('active');
          } else {
            pBtn.classList.remove('active');
          }
        });
      } else {
        customLimitTimePresets.style.display = 'none';
        customLimitSuffix.textContent = 'words';
        customLimitInput.placeholder = 'e.g. 150';
      }
      
      customLimitInput.value = '';
      customLimitModal.classList.remove('hidden');
      customLimitInput.focus();
      return;
    }

    const activeBtn = configLimitGroup.querySelector('.config-btn.active');
    if (activeBtn) activeBtn.classList.remove('active');
    btn.classList.add('active');
    testLimit = parseInt(btn.dataset.limit);
    resetTest();
  });

  // Reset Actions
  resetBtn.addEventListener('click', () => {
    resetTest();
    typingInput.focus();
  });
  resultsRestartBtn.addEventListener('click', () => {
    resetTest();
    typingInput.focus();
  });

  // Sound Control
  soundToggle.addEventListener('click', toggleSoundSettings);

  // Theme controls
  themeMenuTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    themeDropdown.classList.toggle('show');
  });

  themeOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      themeOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const selectedTheme = opt.dataset.theme;
      setTheme(selectedTheme);
      themeDropdown.classList.remove('show');
    });
  });

  // Modals Actions
  historyBtn.addEventListener('click', openHistoryModal);
  closeHistoryBtn.addEventListener('click', closeHistoryModal);
  clearHistoryBtn.addEventListener('click', clearAllHistory);
  viewHistoryFromResults.addEventListener('click', openHistoryModal);

  openShortcutsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    shortcutsModal.classList.remove('hidden');
  });
  closeShortcutsBtn.addEventListener('click', () => {
    shortcutsModal.classList.add('hidden');
  });

  // Custom Limit Modal Actions
  closeCustomLimitBtn.addEventListener('click', () => {
    customLimitModal.classList.add('hidden');
    typingInput.focus();
  });

  customLimitModal.addEventListener('click', (e) => {
    if (e.target === customLimitModal) {
      customLimitModal.classList.add('hidden');
      typingInput.focus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !customLimitModal.classList.contains('hidden')) {
      customLimitModal.classList.add('hidden');
      typingInput.focus();
    }
  });

  presetMinutesBtns.forEach(pBtn => {
    pBtn.addEventListener('click', () => {
      const minutes = parseInt(pBtn.dataset.minutes);
      testLimit = minutes * 60;
      buildLimitConfigOptions();
      customLimitModal.classList.add('hidden');
      resetTest();
      typingInput.focus();
    });
  });

  applyCustomLimitBtn.addEventListener('click', submitCustomLimit);
  customLimitInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      submitCustomLimit();
    }
  });

  function submitCustomLimit() {
    const val = parseInt(customLimitInput.value);
    const maxVal = testMode === 'time' ? 1800 : 1000; // max 30 minutes
    const minVal = 5;
    
    if (!isNaN(val) && val >= minVal && val <= maxVal) {
      testLimit = val;
      buildLimitConfigOptions();
      customLimitModal.classList.add('hidden');
      resetTest();
      typingInput.focus();
    } else {
      alert(`Please enter a valid number between ${minVal} and ${maxVal}.`);
    }
  }

  saveResultBtn.addEventListener('click', () => {
    if (!testFinished) return;
    saveCurrentRunToHistory();
    saveResultBtn.disabled = true;
    saveResultBtn.textContent = "Saved";
    saveResultBtn.style.opacity = "0.5";
  });

  // Abort button click resets test
  abortBtn.addEventListener('click', () => {
    resetTest();
    typingInput.focus();
  });

  // Window resize resets caret positions smoothly
  window.addEventListener('resize', updateScrollAndCaret);
}

// --- Caret Mechanics (Zen Caret) ---

function resetCaretBlinking() {
  caret.classList.remove('blinking');
  clearTimeout(caretBlinkTimeout);
  caretBlinkTimeout = setTimeout(() => {
    caret.classList.add('blinking');
  }, 500);
}

function updateScrollAndCaret() {
  const activeWord = wordsContainer.children[currentWordIndex];
  if (!activeWord) return;

  // Determine line scroll offset by looking at relative vertical position of the active word
  // Line height is ~34px, gap is ~19px, so offset exceeding 45px indicates second line or lower
  const firstWord = wordsContainer.children[0];
  let scrollOffset = 0;
  if (firstWord) {
    const relativeOffsetTop = activeWord.offsetTop - firstWord.offsetTop;
    if (relativeOffsetTop > 45) {
      scrollOffset = relativeOffsetTop - 12; // Shifting container up, keeping active line centered
    }
  }

  wordsContainer.style.transform = `translateY(${-scrollOffset}px)`;

  // Locate the caret coordinates relative to current typed letter
  const activeLetter = activeWord.children[currentLetterIndex];
  let caretLeft = 0;
  let caretTop = activeWord.offsetTop;
  let caretHeight = 28;

  if (activeLetter) {
    caretLeft = activeWord.offsetLeft + activeLetter.offsetLeft;
    caretTop = activeWord.offsetTop + activeLetter.offsetTop;
    caretHeight = activeLetter.offsetHeight || 28;
  } else {
    // If typing extends past the word limit or we are at the end, anchor caret after the last character
    const lastLetter = activeWord.children[activeWord.children.length - 1];
    if (lastLetter) {
      caretLeft = activeWord.offsetLeft + lastLetter.offsetLeft + lastLetter.offsetWidth;
      caretTop = activeWord.offsetTop + lastLetter.offsetTop;
      caretHeight = lastLetter.offsetHeight || 28;
    } else {
      // Empty word fallback
      caretLeft = activeWord.offsetLeft;
      caretTop = activeWord.offsetTop;
    }
  }

  // Update caret styles with absolute layouts
  caret.style.left = `${caretLeft}px`;
  caret.style.top = `${caretTop}px`;
  caret.style.height = `${caretHeight}px`;
}

// --- Text Generation & Layout Setup ---

function buildLimitConfigOptions() {
  let html = '';
  if (testMode === 'time') {
    const limits = [30, 60, 120];
    limits.forEach(lim => {
      const active = lim === testLimit ? 'active' : '';
      html += `<button class="config-btn ${active}" data-limit="${lim}">${lim}</button>`;
    });
    
    // Add custom limit button (active if current limit is custom, label shows custom limit)
    const isCustom = !limits.includes(testLimit);
    const activeCustom = isCustom ? 'active' : '';
    const label = isCustom ? `${testLimit}s` : 'custom';
    html += `<button class="config-btn custom-limit-btn ${activeCustom}" id="custom-limit-btn">${label}</button>`;
  } else {
    const limits = [10, 25, 50, 100];
    limits.forEach(lim => {
      const isActive = lim === testLimit ? 'active' : '';
      html += `<button class="config-btn ${isActive}" data-limit="${lim}">${lim}</button>`;
    });
    
    // Add custom limit button (active if current limit is custom, label shows custom limit)
    const isCustom = !limits.includes(testLimit);
    const activeCustom = isCustom ? 'active' : '';
    const label = isCustom ? `${testLimit}w` : 'custom';
    html += `<button class="config-btn custom-limit-btn ${activeCustom}" id="custom-limit-btn">${label}</button>`;
  }
  configLimitGroup.innerHTML = html;
}

function generateTestText() {
  let rawText = '';
  // Math estimation: average speed is 50-100 WPM, let's generate 2.5 words per second + 100 buffer words.
  const count = testMode === 'words-count' ? testLimit : Math.ceil(testLimit * 2.5) + 100;
  
  if (testType === 'words') {
    let wordsAccumulator = [];
    while (wordsAccumulator.length < count) {
      const shuffled = [...ENGLISH_WORDS].sort(() => 0.5 - Math.random());
      wordsAccumulator.push(...shuffled);
    }
    rawText = wordsAccumulator.slice(0, count).join(' ');
  } else if (testType === 'marketing') {
    let wordsAccumulator = [];
    let textIndex = 0;
    while (wordsAccumulator.length < count) {
      const shuffled = [...MARKETING_TEXTS].sort(() => 0.5 - Math.random());
      const paragraph = shuffled[textIndex % shuffled.length];
      wordsAccumulator.push(...paragraph.split(/\s+/));
      textIndex++;
    }
    rawText = wordsAccumulator.slice(0, count).join(' ');
  } else if (testType === 'quotes') {
    let wordsAccumulator = [];
    let quoteIndex = 0;
    while (wordsAccumulator.length < count) {
      const shuffled = [...QUOTES].sort(() => 0.5 - Math.random());
      const quote = shuffled[quoteIndex % shuffled.length];
      wordsAccumulator.push(...quote.text.split(/\s+/));
      quoteIndex++;
    }
    rawText = wordsAccumulator.slice(0, count).join(' ');
  } else if (testType === 'code') {
    let wordsAccumulator = [];
    let codeIndex = 0;
    while (wordsAccumulator.length < count) {
      const shuffled = [...CODE_FRAGMENTS].sort(() => 0.5 - Math.random());
      const codeSnippet = shuffled[codeIndex % shuffled.length];
      wordsAccumulator.push(...codeSnippet.split(/\s+/));
      codeIndex++;
    }
    rawText = wordsAccumulator.slice(0, count).join(' ');
  }

  // Split string into word arrays, omitting empty strings
  wordsList = rawText.split(/\s+/).filter(w => w.length > 0);
  
  // Re-initialize history arrays
  typedWordsHistory = Array(wordsList.length).fill('');
}

function renderTextToUI() {
  wordsContainer.innerHTML = '';
  
  wordsList.forEach((word, index) => {
    const wordDiv = document.createElement('div');
    wordDiv.classList.add('word');
    wordDiv.id = `w-${index}`;
    
    // Add letters
    for (let char of word) {
      const letterSpan = document.createElement('span');
      letterSpan.classList.add('letter');
      letterSpan.textContent = char;
      wordDiv.appendChild(letterSpan);
    }
    
    wordsContainer.appendChild(wordDiv);
  });

  // Re-append the caret element at the end of the container to keep it in the DOM hierarchy
  wordsContainer.appendChild(caret);

  // Make the first word element active
  if (wordsContainer.children[0]) {
    wordsContainer.children[0].classList.add('active-word');
  }

  // Reset scrolled text position
  wordsContainer.style.transform = 'translateY(0px)';
}

// --- Synthesizer Sound Engine (Cherry MX Clicks) ---

function initAudioContext() {
  if (!soundContext) {
    soundContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (soundContext.state === 'suspended') {
    soundContext.resume();
  }
}

function playKeypressAudio(isCorrectChar) {
  if (soundType === 'off') return;
  
  try {
    initAudioContext();
    const ctx = soundContext;
    const now = ctx.currentTime;

    // Direct buzzer/feedback for errors
    if (!isCorrectChar) {
      // Short buzzer error thud
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
      return;
    }

    if (soundType === 'clicky') {
      // Cherry MX Blue style Click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      // Shift pitches slightly to sound natural
      const pitchOffset = Math.random() * 100 - 50;
      osc.frequency.setValueAtTime(1800 + pitchOffset, now);
      osc.frequency.exponentialRampToValueAtTime(1000 + pitchOffset, now + 0.008);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.015);
      
      // Add very quick white noise burst for key mechanical slide friction
      const bufferSize = ctx.sampleRate * 0.005; // 5ms burst
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.04, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.005);
      
      noise.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
    } else if (soundType === 'thocky') {
      // Thock/Cherry MX Brown/Red style
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      const pitchOffset = Math.random() * 15 - 7;
      osc.frequency.setValueAtTime(250 + pitchOffset, now);
      osc.frequency.exponentialRampToValueAtTime(120 + pitchOffset, now + 0.025);
      
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  } catch (e) {
    console.warn("Audio Synthesizer playback error: ", e);
  }
}

function toggleSoundSettings() {
  if (soundType === 'clicky') {
    soundType = 'thocky';
    soundLabel.textContent = 'thocky';
    soundToggle.title = 'Keyboard Sound: Cherry MX Brown (Thock)';
  } else if (soundType === 'thocky') {
    soundType = 'beep';
    soundLabel.textContent = 'typo buzzer';
    soundToggle.title = 'Keyboard Sound: Error buzzer only';
  } else if (soundType === 'beep') {
    soundType = 'off';
    soundLabel.textContent = 'muted';
    soundToggle.title = 'Keyboard Sound: Muted';
  } else {
    soundType = 'clicky';
    soundLabel.textContent = 'clicky';
    soundToggle.title = 'Keyboard Sound: Cherry MX Blue (Click)';
  }
  
  // Play test sound
  playKeypressAudio(true);
}

// --- Typing Actions & Logic ---

function handleTypingInput(e) {
  const value = typingInput.value;
  
  // Start the test on the very first character input
  if (!testActive && !testFinished && value.length > 0) {
    startTestTimer();
  }

  if (testFinished) return;

  const currentWordText = wordsList[currentWordIndex];
  
  // Update state histories
  typedWordsHistory[currentWordIndex] = value;
  
  // Evaluate characters typed in current word
  const wordDiv = document.getElementById(`w-${currentWordIndex}`);
  const maxLen = Math.max(currentWordText.length, value.length);
  
  // Keep track of characters evaluated to play sound
  let soundPlayed = false;
  
  // Empty out word structure and rebuild HTML structure
  let wordHTML = '';
  let correctInThisWord = 0;
  
  for (let i = 0; i < maxLen; i++) {
    const targetChar = currentWordText[i];
    const typedChar = value[i];
    
    if (i < currentWordText.length) {
      if (typedChar === undefined) {
        wordHTML += `<span class="letter">${targetChar}</span>`;
      } else if (typedChar === targetChar) {
        wordHTML += `<span class="letter correct">${targetChar}</span>`;
        correctInThisWord++;
        
        // Play correct feedback once for the newly typed character
        if (i === value.length - 1 && !soundPlayed) {
          playKeypressAudio(true);
          soundPlayed = true;
          keystrokesCorrect++;
          totalKeystrokes++;
        }
      } else {
        wordHTML += `<span class="letter incorrect">${targetChar}</span>`;
        
        if (i === value.length - 1 && !soundPlayed) {
          playKeypressAudio(false);
          soundPlayed = true;
          keystrokesIncorrect++;
          errorsHistoryCount++;
          totalKeystrokes++;
        }
      }
    } else {
      // Extra characters beyond target length
      wordHTML += `<span class="letter extra incorrect">${typedChar}</span>`;
      
      if (i === value.length - 1 && !soundPlayed) {
        playKeypressAudio(false);
        soundPlayed = true;
        keystrokesIncorrect++;
        errorsHistoryCount++;
        totalKeystrokes++;
      }
    }
  }
  
  wordDiv.innerHTML = wordHTML;
  currentLetterIndex = value.length;
  
  // Move caret and adjust wrapping offset
  updateScrollAndCaret();
  resetCaretBlinking();
}

function handleSpecialKeys(e) {
  // Block cursor-moving keys to keep cursor locked at the end of input
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    return;
  }

  // If hitting Space, proceed to next word
  if (e.key === ' ') {
    e.preventDefault();
    const value = typingInput.value;
    
    // Ignore leading space or space on blank inputs
    if (value.length === 0) return;
    
    // Finalize typing of current word
    const currentWordText = wordsList[currentWordIndex];
    const wordDiv = document.getElementById(`w-${currentWordIndex}`);
    
    wordDiv.classList.remove('active-word');
    
    // If not matching perfectly, mark the word as errored
    if (value !== currentWordText) {
      wordDiv.classList.add('error-word');
    }
    
    currentWordIndex++;
    
    // Check if test ends
    if (currentWordIndex >= wordsList.length) {
      finishTypingTest();
      return;
    }
    
    // Shift layout styles
    const nextWordDiv = document.getElementById(`w-${currentWordIndex}`);
    if (nextWordDiv) {
      nextWordDiv.classList.add('active-word');
    }
    
    // Clear input for next word
    typingInput.value = '';
    currentLetterIndex = 0;
    
    // Update live WPM and Accuracy display seamlessly at the completion of each word
    updateLiveWpmDisplay();
    
    // If words limit mode, check if we hit limit
    if (testMode === 'words-count' && currentWordIndex >= testLimit) {
      finishTypingTest();
      return;
    }
    
    updateScrollAndCaret();
    return;
  }

  // Handle Backspace back to previous words
  if (e.key === 'Backspace') {
    const value = typingInput.value;
    
    // If current word input is empty, user is trying to backspace into the previous word
    if (value.length === 0 && currentWordIndex > 0) {
      e.preventDefault();
      
      const prevWordDiv = document.getElementById(`w-${currentWordIndex - 1}`);
      
      // Remove errors from previous word structure and make it active
      document.getElementById(`w-${currentWordIndex}`).classList.remove('active-word');
      prevWordDiv.classList.add('active-word');
      prevWordDiv.classList.remove('error-word');
      
      currentWordIndex--;
      
      // Load previous text into input
      const prevWordTyped = typedWordsHistory[currentWordIndex];
      typingInput.value = prevWordTyped;
      currentLetterIndex = prevWordTyped.length;
      
      updateScrollAndCaret();
      resetCaretBlinking();
    }
  }

  // Ctrl + Backspace to clear entire word
  if (e.key === 'Backspace' && e.ctrlKey) {
    e.preventDefault();
    typingInput.value = '';
    currentLetterIndex = 0;
    
    // Re-render empty active word
    const currentWordText = wordsList[currentWordIndex];
    const wordDiv = document.getElementById(`w-${currentWordIndex}`);
    
    let html = '';
    for (let char of currentWordText) {
      html += `<span class="letter">${char}</span>`;
    }
    wordDiv.innerHTML = html;
    
    updateScrollAndCaret();
    resetCaretBlinking();
  }
}

// --- Test State Controllers ---

function startTestTimer() {
  testActive = true;
  startTime = Date.now();
  timeElapsed = 0;
  
  // Fade out ambient elements (headers, theme buttons, footers)
  document.querySelectorAll('.ambient-element').forEach(el => {
    el.classList.add('ambient-fade');
  });
  
  // Reveal live wpm details and abort button
  liveWpmDisplay.classList.remove('hidden');
  abortBtn.classList.add('show');

  timerInterval = setInterval(() => {
    timeElapsed++;
    
    if (testMode === 'time') {
      timeLeft = Math.max(0, testLimit - timeElapsed);
      timerDisplay.textContent = timeLeft;
      
      // Capture stats timeline
      recordSecondData();
      
      if (timeLeft <= 0) {
        finishTypingTest();
      }
    } else {
      // Words Count mode: timer counts up
      timerDisplay.textContent = `${currentWordIndex}/${testLimit}`;
      
      // Capture stats timeline
      recordSecondData();
    }
  }, 1000);
}

function recordSecondData() {
  const currentWpmStats = calculateWpmStats();
  secondStats.push({
    wpm: currentWpmStats.net,
    rawWpm: currentWpmStats.raw,
    accuracy: currentWpmStats.acc,
    time: timeElapsed
  });
}

function calculateWpmStats() {
  const minutes = timeElapsed > 0 ? (timeElapsed / 60) : (1 / 60);
  
  // Calculate correct typed characters dynamically in historical context
  let correctCharsCount = 0;
  
  // Loop through history
  for (let i = 0; i <= currentWordIndex; i++) {
    const wordText = wordsList[i];
    const typedText = typedWordsHistory[i] || '';
    if (!wordText) continue;
    
    // Find perfect matching characters
    for (let j = 0; j < typedText.length; j++) {
      if (typedText[j] === wordText[j]) {
        correctCharsCount++;
      }
    }
    // Account for correct trailing space keypresses
    if (i < currentWordIndex && typedText === wordText) {
      correctCharsCount++; // Space key was typed correctly
    }
  }

  // WPM Formula: (correct characters / 5) / time (minutes)
  const netWpm = Math.round((correctCharsCount / 5) / minutes);
  const rawWpm = Math.round((totalKeystrokes / 5) / minutes);
  
  // Accuracy = (correct keystrokes / total keystrokes)
  const acc = totalKeystrokes > 0 ? Math.round(((totalKeystrokes - errorsHistoryCount) / totalKeystrokes) * 100) : 100;
  
  return {
    net: Math.max(0, netWpm),
    raw: Math.max(0, rawWpm),
    acc: Math.max(0, Math.min(100, acc))
  };
}

function updateLiveWpmDisplay() {
  if (!testActive) return;
  const currentWpmStats = calculateWpmStats();
  
  liveWpmDisplay.innerHTML = `${currentWpmStats.net} <span class="subtext">wpm</span> <span style="opacity: 0.35; margin: 0 0.6rem;">/</span> ${currentWpmStats.acc}<span class="subtext">% acc</span>`;
}

function finishTypingTest() {
  testActive = false;
  testFinished = true;
  clearInterval(timerInterval);
  
  // Hide active abort button
  abortBtn.classList.remove('show');
  
  // Restore ambient UI elements
  document.querySelectorAll('.ambient-element').forEach(el => {
    el.classList.remove('ambient-fade');
  });

  // Ensure stats timeline has at least one capture point if completed immediately
  if (secondStats.length === 0) {
    recordSecondData();
  }

  // Show stats panel and hide typing board
  testWrapper.classList.add('hidden');
  resultsWrapper.classList.remove('hidden');

  // Compute final values
  const stats = calculateWpmStats();
  
  // WPM and Raw values
  resWpm.textContent = stats.net;
  resRawWpm.textContent = `raw: ${stats.raw}`;
  
  // Accuracy
  resAccuracy.textContent = `${stats.acc}%`;
  resTypos.textContent = `typos: ${errorsHistoryCount}`;
  
  // Time Taken
  resTime.textContent = `${timeElapsed}s`;
  resCharacters.textContent = `keys: ${keystrokesCorrect}/${keystrokesIncorrect}/${totalKeystrokes - (keystrokesCorrect + keystrokesIncorrect)}`; // correct/incorrect/extra
  
  // Consistency Calculation (Monkeytype standard WPM standard deviation)
  const consistency = calculateConsistencyPercentage();
  resConsistency.textContent = `${consistency}%`;
  
  // Mode label
  resMode.textContent = `mode: ${testMode} ${testLimit} (${testType})`;

  // Save current run enables
  saveResultBtn.disabled = false;
  saveResultBtn.textContent = "Save Result";
  saveResultBtn.style.opacity = "1";

  // Build Results Graph
  renderStatsChart();
}

function calculateConsistencyPercentage() {
  if (secondStats.length < 2) return 100;
  
  // Calculate differences between successive WPM logs
  const wpms = secondStats.map(s => s.wpm);
  const avgWpm = wpms.reduce((a, b) => a + b, 0) / wpms.length;
  
  if (avgWpm === 0) return 0;
  
  // Compute variance
  const variance = wpms.reduce((a, b) => a + Math.pow(b - avgWpm, 2), 0) / wpms.length;
  const stdDev = Math.sqrt(variance);
  
  // Percentage approximation (100 - Coefficient of Variation)
  const cv = stdDev / avgWpm;
  const consistency = Math.round(Math.max(0, (1 - cv) * 100));
  return Math.min(100, consistency);
}

function resetTest() {
  // Clear timer
  clearInterval(timerInterval);
  
  // Hide abort button on reset
  abortBtn.classList.remove('show');
  
  // Reset state variables
  testActive = false;
  testFinished = false;
  startTime = null;
  timeElapsed = 0;
  currentWordIndex = 0;
  currentLetterIndex = 0;
  keystrokesCorrect = 0;
  keystrokesIncorrect = 0;
  totalKeystrokes = 0;
  errorsHistoryCount = 0;
  secondStats = [];

  // Reset UI Timer displays
  if (testMode === 'time') {
    timeLeft = testLimit;
    timerDisplay.textContent = timeLeft;
  } else {
    timerDisplay.textContent = `0/${testLimit}`;
  }
  
  // Clear displays
  liveWpmDisplay.classList.add('hidden');
  liveWpmDisplay.innerHTML = `0 <span class="subtext">wpm</span>`;
  
  // Re-generate text
  generateTestText();
  renderTextToUI();

  // Reset inputs
  typingInput.value = '';
  
  // Make active layout structures
  testWrapper.classList.remove('hidden');
  resultsWrapper.classList.add('hidden');
  
  // Remove ambient faded styles
  document.querySelectorAll('.ambient-element').forEach(el => {
    el.classList.remove('ambient-fade');
  });

  // Reposition caret
  setTimeout(updateScrollAndCaret, 50);
}

// --- Chart.js Graph Rendering ---

function renderStatsChart() {
  const themeColors = getThemeColors();
  const canvasCtx = document.getElementById('stats-chart').getContext('2d');
  
  if (statsChartInstance) {
    statsChartInstance.destroy();
  }

  // Populate chart coordinates
  const labels = secondStats.map(s => `${s.time}s`);
  const wpmData = secondStats.map(s => s.wpm);
  const rawWpmData = secondStats.map(s => s.rawWpm);
  const accData = secondStats.map(s => s.accuracy);

  statsChartInstance = new Chart(canvasCtx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'WPM (Net)',
          data: wpmData,
          borderColor: themeColors.main,
          backgroundColor: 'transparent',
          borderWidth: 2.5,
          tension: 0.35,
          pointRadius: 3,
          pointHoverRadius: 5,
          yAxisID: 'y'
        },
        {
          label: 'Raw WPM',
          data: rawWpmData,
          borderColor: themeColors.sub,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderDash: [5, 5],
          tension: 0.35,
          pointRadius: 0,
          yAxisID: 'y'
        },
        {
          label: 'Accuracy',
          data: accData,
          borderColor: themeColors.error,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          tension: 0.1,
          pointRadius: 0,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: {
            color: 'rgba(255,255,255,0.03)'
          },
          ticks: {
            color: themeColors.sub,
            font: { family: 'Outfit', size: 11 }
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          grid: {
            color: 'rgba(255,255,255,0.04)'
          },
          ticks: {
            color: themeColors.sub,
            font: { family: 'JetBrains Mono', size: 11 }
          },
          title: {
            display: true,
            text: 'Words Per Minute',
            color: themeColors.sub,
            font: { family: 'Outfit', size: 12 }
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: {
            drawOnChartArea: false // prevent grid line overlapping
          },
          ticks: {
            color: themeColors.error,
            font: { family: 'JetBrains Mono', size: 11 }
          },
          title: {
            display: true,
            text: 'Accuracy %',
            color: themeColors.error,
            font: { family: 'Outfit', size: 12 }
          },
          min: 0,
          max: 100
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: themeColors.text,
            font: { family: 'Outfit', size: 12 }
          }
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: themeColors.bg === '#fff5f6' ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.08)',
          titleFont: { family: 'Outfit', size: 12 },
          bodyFont: { family: 'JetBrains Mono', size: 12 }
        }
      }
    }
  });
}

function getThemeColors() {
  const style = getComputedStyle(document.body);
  return {
    bg: style.getPropertyValue('--bg-color').trim(),
    main: style.getPropertyValue('--main-color').trim(),
    sub: style.getPropertyValue('--sub-color').trim(),
    text: style.getPropertyValue('--text-color').trim(),
    error: style.getPropertyValue('--error-color').trim()
  };
}

// --- History & Persistence (LocalStorage) ---

function saveCurrentRunToHistory() {
  const stats = calculateWpmStats();
  const timestamp = new Date().toISOString();
  
  const record = {
    date: timestamp,
    mode: `${testMode} ${testLimit} (${testType})`,
    wpm: stats.net,
    accuracy: stats.acc,
    typos: errorsHistoryCount
  };

  let history = [];
  try {
    const existing = localStorage.getItem('lda_typing_history') || localStorage.getItem('zentype_history');
    if (existing) history = JSON.parse(existing);
  } catch (e) {
    console.warn("Could not retrieve history from localstorage: ", e);
  }

  history.unshift(record);
  
  try {
    localStorage.setItem('lda_typing_history', JSON.stringify(history));
    // Clear out old namespace to keep storage clean
    localStorage.removeItem('zentype_history');
  } catch (e) {
    console.warn("Could not save history to localstorage: ", e);
  }
}

function loadHistoryFromStorage() {
  let history = [];
  try {
    const existing = localStorage.getItem('lda_typing_history') || localStorage.getItem('zentype_history');
    if (existing) history = JSON.parse(existing);
  } catch (e) {
    console.warn(e);
  }
  return history;
}

function renderHistoryTable() {
  const history = loadHistoryFromStorage();
  
  if (history.length === 0) {
    historyTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-table-msg">No tests recorded yet. Start typing to write history.</td>
      </tr>
    `;
    histAvgWpm.textContent = '0';
    histAvgAcc.textContent = '0%';
    histTotalTests.textContent = '0';
    return;
  }

  // Calculate Averages
  const totalTests = history.length;
  const avgWpmVal = Math.round(history.reduce((sum, item) => sum + item.wpm, 0) / totalTests);
  const avgAccVal = Math.round(history.reduce((sum, item) => sum + item.accuracy, 0) / totalTests);

  histAvgWpm.textContent = avgWpmVal;
  histAvgAcc.textContent = `${avgAccVal}%`;
  histTotalTests.textContent = totalTests;

  // Build rows
  let html = '';
  history.forEach(item => {
    const dateFormatted = new Date(item.date).toLocaleDateString(undefined, { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    
    html += `
      <tr>
        <td>${dateFormatted}</td>
        <td>${item.mode}</td>
        <td><strong>${item.wpm}</strong></td>
        <td>${item.accuracy}%</td>
        <td>${item.typos}</td>
      </tr>
    `;
  });
  
  historyTableBody.innerHTML = html;
}

function openHistoryModal() {
  renderHistoryTable();
  historyModal.classList.remove('hidden');
}

function closeHistoryModal() {
  historyModal.classList.add('hidden');
}

function clearAllHistory() {
  if (confirm("Are you sure you want to permanently delete your typing records? This cannot be undone.")) {
    localStorage.removeItem('lda_typing_history');
    localStorage.removeItem('zentype_history');
    renderHistoryTable();
  }
}

// --- Theme Manager ---

function setTheme(themeName) {
  // Clear themes from body
  document.body.className = '';
  document.body.classList.add(`theme-${themeName}`);
  
  // Set UI triggers display
  themeNameDisplay.textContent = themeName;
  
  // Save theme choice
  localStorage.setItem('lda_typing_theme', themeName);
  localStorage.removeItem('zentype_theme');

  // If results page is visible, redraw chart to reflect new colors
  if (testFinished && statsChartInstance) {
    renderStatsChart();
  }
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem('lda_typing_theme') || localStorage.getItem('zentype_theme') || 'charcoal';
  setTheme(savedTheme);
  
  // Highlight appropriate selector dropdown
  themeOptions.forEach(opt => {
    if (opt.dataset.theme === savedTheme) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });
}

// --- Application Core Entry Point ---

document.addEventListener('DOMContentLoaded', () => {
  // Load settings
  loadSavedTheme();
  buildLimitConfigOptions();
  
  // Create typing interface
  generateTestText();
  renderTextToUI();
  
  // Attach events
  initEvents();
  
  // Initial caret refresh
  setTimeout(updateScrollAndCaret, 200);

  // Re-verify caret dimensions after web fonts have completed loading to avoid shifting offsets
  if (document.fonts) {
    document.fonts.ready.then(() => {
      updateScrollAndCaret();
    });
  }
});
