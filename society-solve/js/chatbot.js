
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("solvemate-widget")) return;

  const translations = {
    en: {
      name: "SolveMate AI",
      welcome: "Hi! 👋 I'm SolveMate AI. How can I help you?",
      placeholder: "Type your question...",
      send: "Send",
      hello: "Hello! 👋 Welcome to Society Solve. How can I help?",
      register: "To register:\n1. Open Register.\n2. Enter your name, phone, email and location.\n3. Create a password.\n4. Submit the form.",
      login: "To log in:\n1. Open Login.\n2. Enter your registered email and password.\n3. Click Login. Check your details if login fails.",
      complaint: "To submit a complaint:\n1. Log in.\n2. Open Report Complaint.\n3. Enter the title, category and location.\n4. Describe the problem.\n5. Submit your complaint.",
      track: "To track a complaint:\n1. Open Track Complaint.\n2. Enter your complaint ID.\n3. Submit to see its status.",
      payment: "For maintenance payment questions, please contact your society administrator. Online payments are not connected in this demo.",
      notice: "Please contact your society administrator for the latest society notices.",
      admin: "Please contact your society administrator for further help.",
      thanks: "You're welcome! 😊",
      fallback: "Sorry, I don't know that yet. Ask me about registration, login, complaints, tracking or payments."
    },

    hi: {
      name: "सॉल्वमेट AI",
      welcome: "नमस्ते! 👋 मैं सॉल्वमेट AI हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",
      placeholder: "अपना सवाल लिखें...",
      send: "भेजें",
      hello: "नमस्ते! Society Solve में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?",
      register: "रजिस्टर करने के लिए:\n1. Register खोलें।\n2. अपना नाम, फोन, ईमेल और पता भरें।\n3. पासवर्ड बनाएं।\n4. फॉर्म जमा करें।",
      login: "लॉगिन करने के लिए:\n1. Login खोलें।\n2. अपना रजिस्टर्ड ईमेल और पासवर्ड डालें।\n3. Login पर क्लिक करें।",
      complaint: "शिकायत दर्ज करने के लिए:\n1. लॉगिन करें।\n2. Report Complaint खोलें।\n3. शीर्षक, श्रेणी और स्थान भरें।\n4. समस्या का विवरण लिखें।\n5. शिकायत जमा करें।",
      track: "शिकायत की स्थिति जानने के लिए:\n1. Track Complaint खोलें।\n2. अपनी शिकायत ID डालें।\n3. Submit करें।",
      payment: "मेंटेनेंस भुगतान के लिए कृपया अपने सोसायटी एडमिन से संपर्क करें।",
      notice: "सोसायटी की नई सूचनाओं के लिए अपने एडमिन से संपर्क करें।",
      admin: "अधिक सहायता के लिए अपने सोसायटी एडमिन से संपर्क करें।",
      thanks: "आपका स्वागत है! 😊",
      fallback: "माफ़ कीजिए, मुझे इसका जवाब नहीं पता। रजिस्ट्रेशन, लॉगिन, शिकायत या ट्रैकिंग के बारे में पूछें।"
    },

    kn: {
      name: "ಸಾಲ್ವ್‌ಮೇಟ್ AI",
      welcome: "ನಮಸ್ಕಾರ! 👋 ನಾನು ಸಾಲ್ವ್‌ಮೇಟ್ AI. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
      placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ...",
      send: "ಕಳುಹಿಸಿ",
      hello: "ನಮಸ್ಕಾರ! Society Solve ಗೆ ಸ್ವಾಗತ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
      register: "ನೋಂದಾಯಿಸಲು:\n1. Register ತೆರೆಯಿರಿ.\n2. ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್, ಇಮೇಲ್ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.\n3. ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ.\n4. ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ.",
      login: "ಲಾಗಿನ್ ಮಾಡಲು:\n1. Login ತೆರೆಯಿರಿ.\n2. ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.\n3. Login ಕ್ಲಿಕ್ ಮಾಡಿ.",
      complaint: "ದೂರು ಸಲ್ಲಿಸಲು:\n1. ಲಾಗಿನ್ ಮಾಡಿ.\n2. Report Complaint ತೆರೆಯಿರಿ.\n3. ಶೀರ್ಷಿಕೆ, ವರ್ಗ ಮತ್ತು ಸ್ಥಳ ನಮೂದಿಸಿ.\n4. ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ.\n5. ದೂರನ್ನು ಸಲ್ಲಿಸಿ.",
      track: "ದೂರಿನ ಸ್ಥಿತಿ ತಿಳಿಯಲು:\n1. Track Complaint ತೆರೆಯಿರಿ.\n2. ನಿಮ್ಮ ದೂರು ID ನಮೂದಿಸಿ.\n3. Submit ಕ್ಲಿಕ್ ಮಾಡಿ.",
      payment: "ನಿರ್ವಹಣಾ ಪಾವತಿಯ ಬಗ್ಗೆ ನಿಮ್ಮ ಸೊಸೈಟಿ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      notice: "ಸೊಸೈಟಿಯ ಪ್ರಕಟಣೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      admin: "ಹೆಚ್ಚಿನ ಸಹಾಯಕ್ಕಾಗಿ ನಿಮ್ಮ ಸೊಸೈಟಿ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      thanks: "ಧನ್ಯವಾದಗಳು! 😊",
      fallback: "ಕ್ಷಮಿಸಿ, ನನಗೆ ಇದರ ಉತ್ತರ ತಿಳಿದಿಲ್ಲ. ನೋಂದಣಿ, ಲಾಗಿನ್, ದೂರು ಅಥವಾ ಸ್ಥಿತಿಯ ಬಗ್ಗೆ ಕೇಳಿ."
    },

    ta: {
      name: "சால்வ்மேட் AI",
      welcome: "வணக்கம்! 👋 நான் சால்வ்மேட் AI. உங்களுக்கு எப்படி உதவலாம்?",
      placeholder: "உங்கள் கேள்வியை எழுதுங்கள்...",
      send: "அனுப்பு",
      hello: "வணக்கம்! Society Solve-க்கு வரவேற்கிறோம். எப்படி உதவலாம்?",
      register: "பதிவு செய்ய:\n1. Register பக்கத்தைத் திறக்கவும்.\n2. பெயர், தொலைபேசி, மின்னஞ்சல் மற்றும் முகவரியை உள்ளிடவும்.\n3. கடவுச்சொல்லை உருவாக்கவும்.\n4. படிவத்தைச் சமர்ப்பிக்கவும்.",
      login: "உள்நுழைய:\n1. Login பக்கத்தைத் திறக்கவும்.\n2. பதிவு செய்த மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.\n3. Login என்பதை அழுத்தவும்.",
      complaint: "புகார் அளிக்க:\n1. உள்நுழையவும்.\n2. Report Complaint பக்கத்தைத் திறக்கவும்.\n3. தலைப்பு, வகை மற்றும் இடத்தை உள்ளிடவும்.\n4. பிரச்சினையை விவரிக்கவும்.\n5. புகாரைச் சமர்ப்பிக்கவும்.",
      track: "புகாரின் நிலையை அறிய:\n1. Track Complaint பக்கத்தைத் திறக்கவும்.\n2. புகார் ID-ஐ உள்ளிடவும்.\n3. Submit என்பதை அழுத்தவும்.",
      payment: "பராமரிப்புக் கட்டணம் தொடர்பாக உங்கள் சொசைட்டி நிர்வாகியைத் தொடர்பு கொள்ளவும்.",
      notice: "சொசைட்டி அறிவிப்புகளுக்கு உங்கள் நிர்வாகியைத் தொடர்பு கொள்ளவும்.",
      admin: "மேலும் உதவிக்கு உங்கள் சொசைட்டி நிர்வாகியைத் தொடர்பு கொள்ளவும்.",
      thanks: "நன்றி! 😊",
      fallback: "மன்னிக்கவும், எனக்கு இதற்கான பதில் தெரியவில்லை. பதிவு, உள்நுழைவு, புகார் அல்லது கண்காணிப்பு பற்றி கேளுங்கள்."
    }
  };

  const style = document.createElement("style");
  style.textContent = `
    #solvemate-widget {
      position:fixed; right:22px; bottom:22px;
      z-index:9999; font-family:Arial,sans-serif;
    }
    #solvemate-toggle {
      width:62px;height:62px;border:0;border-radius:50%;
      background:#2563eb;color:white;font-size:27px;
      cursor:pointer;box-shadow:0 4px 16px #0003;
    }
    #solvemate-panel {
      display:none;position:absolute;right:0;bottom:76px;
      width:340px;max-width:calc(100vw - 32px);
      height:460px;background:white;border-radius:15px;
      box-shadow:0 5px 25px #0003;overflow:hidden;
      border:1px solid #ddd;
    }
    #solvemate-header {
      background:#2563eb;color:white;padding:12px;
      font-weight:bold;display:flex;
      justify-content:space-between;align-items:center;
    }
    #solvemate-language {
      width:100%;padding:9px;border:0;
      border-bottom:1px solid #ddd;background:#f8fafc;
    }
    #solvemate-close {
      background:transparent;color:white;
      border:0;font-size:20px;cursor:pointer;
    }
    #solvemate-messages {
      height:310px;overflow-y:auto;padding:12px;
      background:#f8fafc;
    }
    .sm-message {
      padding:10px 12px;border-radius:12px;
      margin:8px 0;max-width:85%;font-size:14px;
      line-height:1.5;white-space:pre-wrap;
    }
    .sm-bot {background:#e2e8f0;color:#172033;}
    .sm-user {background:#2563eb;color:white;margin-left:auto;}
    #solvemate-form {
      display:flex;padding:10px;gap:7px;border-top:1px solid #ddd;
    }
    #solvemate-input {
      flex:1;min-width:0;padding:11px;
      border:1px solid #cbd5e1;border-radius:20px;
    }
    #solvemate-send {
      background:#2563eb;color:white;border:0;
      border-radius:20px;padding:0 15px;cursor:pointer;
    }
  `;
  document.head.appendChild(style);

  const widget = document.createElement("div");
  widget.id = "solvemate-widget";
  widget.innerHTML = `
    <section id="solvemate-panel" aria-label="SolveMate AI chat">
      <div id="solvemate-header">
        <span>🤖 SolveMate AI</span>
        <button id="solvemate-close" aria-label="Close chat">×</button>
      </div>
      <select id="solvemate-language" aria-label="Choose language">
        <option value="en">🇬🇧 English</option>
        <option value="hi">🇮🇳 हिन्दी</option>
        <option value="kn">🇮🇳 ಕನ್ನಡ</option>
        <option value="ta">🇮🇳 தமிழ்</option>
      </select>
      <div id="solvemate-messages" aria-live="polite"></div>
      <form id="solvemate-form">
        <input id="solvemate-input" placeholder="Type your question..." autocomplete="off" required>
        <button id="solvemate-send" type="submit">Send</button>
      </form>
    </section>
    <button id="solvemate-toggle" aria-label="Open SolveMate AI">💬</button>
  `;
  document.body.appendChild(widget);

  const panel = document.getElementById("solvemate-panel");
  const messages = document.getElementById("solvemate-messages");
  const input = document.getElementById("solvemate-input");
  const language = document.getElementById("solvemate-language");
  const send = document.getElementById("solvemate-send");

  let currentLanguage = "en";

  function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = `sm-message sm-${sender}`;
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function detectIntent(question) {
    const q = question.toLowerCase();

    if (/hello|hi|hey|ನಮಸ್ಕಾರ|வணக்கம்|नमस्ते|नमस्कार/.test(q)) return "hello";
    if (/register|registration|sign up|ನೋಂದಣಿ|பதிவு|रजिस्टर|पंजीकरण/.test(q)) return "register";
    if (/login|log in|password|ಲಾಗಿನ್|உள்நுழை|लॉगिन|पासवर्ड/.test(q)) return "login";
    if (/complaint|report|ದೂರು|புகார்|शिकायत/.test(q)) return "complaint";
    if (/track|status|ಸ್ಥಿತಿ|கண்காணி|நிலை|ट्रैक|स्थिति/.test(q)) return "track";
    if (/payment|maintenance|ಪಾವತಿ|கட்டணம்|भुगतान|मेंटेनेंस/.test(q)) return "payment";
    if (/notice|announcement|ಪ್ರಕಟಣೆ|அறிவிப்பு|सूचना|घोषणा/.test(q)) return "notice";
    if (/admin|contact|ನಿರ್ವಾಹಕ|நிர்வாகி|एडमिन|संपर्क/.test(q)) return "admin";
    if (/thank|ಧನ್ಯವಾದ|நன்றி|धन्यवाद/.test(q)) return "thanks";

    return "fallback";
  }

  function getReply(question) {
    const intent = detectIntent(question);
    return translations[currentLanguage][intent];
  }

  function updateLanguage() {
    currentLanguage = language.value;
    const t = translations[currentLanguage];

    input.placeholder = t.placeholder;
    send.textContent = t.send;
    messages.innerHTML = "";
    addMessage(t.welcome, "bot");
  }

  language.addEventListener("change", updateLanguage);

  document.getElementById("solvemate-toggle").addEventListener("click", () => {
    panel.style.display = "block";
    input.focus();
  });

  document.getElementById("solvemate-close").addEventListener("click", () => {
    panel.style.display = "none";
  });

  document.getElementById("solvemate-form").addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;

    addMessage(question, "user");
    input.value = "";

    setTimeout(() => {
      addMessage(getReply(question), "bot");
    }, 300);
  });

  updateLanguage();
});
