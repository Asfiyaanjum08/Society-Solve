
document.addEventListener("DOMContentLoaded", () => {

  const translations = {

    // ENGLISH
    en: {
      home: "Home",
      login: "Login",
      register: "Register",
      dashboard: "Dashboard",
      report: "Report Complaint",
      track: "Track Complaint",
      admin: "Admin",
      logout: "Logout",
      welcome: "Welcome to Society Solve",
      tagline: "A smarter way to manage your society",
      email: "Email Address",
      password: "Password",
      name: "Full Name",
      phone: "Phone Number",
      location: "Location",
      submit: "Submit",
      cancel: "Cancel",
      description: "Description",
      category: "Category",
      status: "Status",
      complaintId: "Complaint ID",
      totalReports: "Total Reports",
      pending: "Pending",
      inProgress: "In Progress",
      resolved: "Resolved",
      language: "Choose Language",
      help: "How can we help you?",

      // HOME PAGE
      homeTitle: "Society Solve | Community Management",
      homeEyebrow: "SMARTER COMMUNITIES, BETTER LIVING",
      homeHeading: "Your Society.\nOur Solution.",
      homeDescription: "Report community issues, track complaints and stay connected with your society — all in one place.",
      reportIssue: "Report an Issue",
      featuresHeading: "Everything Your Society Needs",
      featureReport: "📝 Report Issues",
      featureReportDesc: "Submit complaints about roads, water, waste and more.",
      featureTrack: "🔍 Track Complaints",
      featureTrackDesc: "Follow your complaint status and updates.",
      featureAdmin: "🏢 Admin Dashboard",
      featureAdminDesc: "Manage complaints and keep your community organised.",
      featureAI: "🤖 AI Support",
      featureAIDesc: "Get help with common questions through the support assistant.",
      footerText: "© 2026 Society Solve. Building better communities together.",

      // TRACK PAGE
      trackingHeading: "COMPLAINT TRACKING",
      trackYourComplaint: "Track Your Complaint",
      trackInstructions: "Enter your complaint ID to see the latest status.",
      trackPlaceholder: "Example: SS1001",
      newIssueQuestion: "Need to report a new issue?",
      reportHere: "Report here",

      // LOGIN PAGE
      loginTitle: "Login | SocietySolve",
      loginEyebrow: "WELCOME BACK",
      loginHeading: "Login to Society Solve",
      loginDescription: "Access your community dashboard.",
      emailPlaceholder: "Enter your email",
      passwordPlaceholder: "Enter your password",
      noAccount: "Don't have an account?",
      adminLogin: "Admin? Admin Login"
    },

    // HINDI
    hi: {
      home: "होम",
      login: "लॉगिन",
      register: "पंजीकरण",
      dashboard: "डैशबोर्ड",
      report: "शिकायत दर्ज करें",
      track: "शिकायत ट्रैक करें",
      admin: "प्रशासक",
      logout: "लॉगआउट",
      welcome: "सोसाइटी सॉल्व में आपका स्वागत है",
      tagline: "आपकी सोसाइटी के प्रबंधन का स्मार्ट तरीका",
      email: "ईमेल पता",
      password: "पासवर्ड",
      name: "पूरा नाम",
      phone: "फोन नंबर",
      location: "स्थान",
      submit: "जमा करें",
      cancel: "रद्द करें",
      description: "विवरण",
      category: "श्रेणी",
      status: "स्थिति",
      complaintId: "शिकायत आईडी",
      totalReports: "कुल शिकायतें",
      pending: "लंबित",
      inProgress: "प्रगति में",
      resolved: "समाधान हुआ",
      language: "भाषा चुनें",
      help: "हम आपकी कैसे मदद कर सकते हैं?",

      // HOME PAGE
      homeTitle: "सोसाइटी सॉल्व | समुदाय प्रबंधन",
      homeEyebrow: "बेहतर समुदाय, बेहतर जीवन",
      homeHeading: "आपकी सोसाइटी।\nहमारा समाधान।",
      homeDescription: "समुदाय की समस्याएँ दर्ज करें, शिकायतों की स्थिति देखें और अपनी सोसाइटी से जुड़े रहें।",
      reportIssue: "समस्या दर्ज करें",
      featuresHeading: "आपकी सोसाइटी की सभी ज़रूरतें",
      featureReport: "📝 समस्याएँ दर्ज करें",
      featureReportDesc: "सड़क, पानी, कचरा और अन्य समस्याओं की शिकायत दर्ज करें।",
      featureTrack: "🔍 शिकायत ट्रैक करें",
      featureTrackDesc: "अपनी शिकायत की स्थिति और अपडेट देखें।",
      featureAdmin: "🏢 एडमिन डैशबोर्ड",
      featureAdminDesc: "शिकायतों का प्रबंधन करें और समुदाय को व्यवस्थित रखें।",
      featureAI: "🤖 AI सहायता",
      featureAIDesc: "सहायता सहायक से सामान्य प्रश्नों के उत्तर पाएँ।",
      footerText: "© 2026 Society Solve. बेहतर समुदाय बनाने की दिशा में।",

      // TRACK PAGE
      trackingHeading: "शिकायत ट्रैकिंग",
      trackYourComplaint: "अपनी शिकायत ट्रैक करें",
      trackInstructions: "स्थिति देखने के लिए अपनी शिकायत ID दर्ज करें।",
      trackPlaceholder: "उदाहरण: SS1001",
      newIssueQuestion: "क्या आप नई शिकायत दर्ज करना चाहते हैं?",
      reportHere: "यहाँ रिपोर्ट करें",

      // LOGIN PAGE
      loginTitle: "लॉगिन | SocietySolve",
      loginEyebrow: "वापस स्वागत है",
      loginHeading: "सोसाइटी सॉल्व में लॉगिन करें",
      loginDescription: "अपने समुदाय डैशबोर्ड तक पहुँचें।",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      noAccount: "क्या आपका खाता नहीं है?",
      adminLogin: "एडमिन? एडमिन लॉगिन"
    },

    // KANNADA
    kn: {
      home: "ಮುಖಪುಟ",
      login: "ಲಾಗಿನ್",
      register: "ನೋಂದಣಿ",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      report: "ದೂರು ಸಲ್ಲಿಸಿ",
      track: "ದೂರು ಪರಿಶೀಲಿಸಿ",
      admin: "ನಿರ್ವಾಹಕರು",
      logout: "ಲಾಗ್ ಔಟ್",
      welcome: "ಸೊಸೈಟಿ ಸಾಲ್ವ್‌ಗೆ ಸ್ವಾಗತ",
      tagline: "ನಿಮ್ಮ ಸೊಸೈಟಿ ನಿರ್ವಹಣೆಗೆ ಸ್ಮಾರ್ಟ್ ವಿಧಾನ",
      email: "ಇಮೇಲ್ ವಿಳಾಸ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
      location: "ಸ್ಥಳ",
      submit: "ಸಲ್ಲಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      description: "ವಿವರಣೆ",
      category: "ವರ್ಗ",
      status: "ಸ್ಥಿತಿ",
      complaintId: "ದೂರು ID",
      totalReports: "ಒಟ್ಟು ದೂರುಗಳು",
      pending: "ಬಾಕಿ ಇದೆ",
      inProgress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
      resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ",
      language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      help: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",

      // HOME PAGE
      homeTitle: "ಸೊಸೈಟಿ ಸಾಲ್ವ್ | ಸಮುದಾಯ ನಿರ್ವಹಣೆ",
      homeEyebrow: "ಉತ್ತಮ ಸಮುದಾಯ, ಉತ್ತಮ ಜೀವನ",
      homeHeading: "ನಿಮ್ಮ ಸೊಸೈಟಿ.\nನಮ್ಮ ಪರಿಹಾರ.",
      homeDescription: "ಸಮುದಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ, ದೂರುಗಳ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಸೊಸೈಟಿಯೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
      reportIssue: "ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ",
      featuresHeading: "ನಿಮ್ಮ ಸೊಸೈಟಿಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ",
      featureReport: "📝 ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ",
      featureReportDesc: "ರಸ್ತೆ, ನೀರು, ತ್ಯಾಜ್ಯ ಮತ್ತು ಇತರ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ದೂರು ಸಲ್ಲಿಸಿ.",
      featureTrack: "🔍 ದೂರುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
      featureTrackDesc: "ನಿಮ್ಮ ದೂರಿನ ಸ್ಥಿತಿ ಮತ್ತು ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      featureAdmin: "🏢 ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      featureAdminDesc: "ದೂರುಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಸಮುದಾಯವನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿಡಿ.",
      featureAI: "🤖 AI ಸಹಾಯ",
      featureAIDesc: "ಸಹಾಯ ಸಹಾಯಕನ ಮೂಲಕ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಪಡೆಯಿರಿ.",
      footerText: "© 2026 Society Solve. ಉತ್ತಮ ಸಮುದಾಯಗಳನ್ನು ನಿರ್ಮಿಸೋಣ.",

      // TRACK PAGE
      trackingHeading: "ದೂರು ಪರಿಶೀಲನೆ",
      trackYourComplaint: "ನಿಮ್ಮ ದೂರನ್ನು ಪರಿಶೀಲಿಸಿ",
      trackInstructions: "ಇತ್ತೀಚಿನ ಸ್ಥಿತಿಯನ್ನು ನೋಡಲು ನಿಮ್ಮ ದೂರು ID ನಮೂದಿಸಿ.",
      trackPlaceholder: "ಉದಾಹರಣೆ: SS1001",
      newIssueQuestion: "ಹೊಸ ದೂರನ್ನು ಸಲ್ಲಿಸಬೇಕೇ?",
      reportHere: "ಇಲ್ಲಿ ಸಲ್ಲಿಸಿ",

      // LOGIN PAGE
      loginTitle: "ಲಾಗಿನ್ | SocietySolve",
      loginEyebrow: "ಮತ್ತೆ ಸ್ವಾಗತ",
      loginHeading: "ಸೊಸೈಟಿ ಸಾಲ್ವ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
      loginDescription: "ನಿಮ್ಮ ಸಮುದಾಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶಿಸಿ.",
      emailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      noAccount: "ನಿಮಗೆ ಖಾತೆ ಇಲ್ಲವೇ?",
      adminLogin: "ನಿರ್ವಾಹಕರೇ? ನಿರ್ವಾಹಕ ಲಾಗಿನ್"
    },

    // TAMIL
    ta: {
      home: "முகப்பு",
      login: "உள்நுழை",
      register: "பதிவு",
      dashboard: "டாஷ்போர்டு",
      report: "புகார் அளிக்க",
      track: "புகாரைக் கண்காணிக்க",
      admin: "நிர்வாகி",
      logout: "வெளியேறு",
      welcome: "சொசைட்டி சால்விற்கு வரவேற்கிறோம்",
      tagline: "உங்கள் சொசைட்டியை நிர்வகிக்க சிறந்த வழி",
      email: "மின்னஞ்சல் முகவரி",
      password: "கடவுச்சொல்",
      name: "முழுப் பெயர்",
      phone: "தொலைபேசி எண்",
      location: "இடம்",
      submit: "சமர்ப்பிக்கவும்",
      cancel: "ரத்து செய்",
      description: "விளக்கம்",
      category: "வகை",
      status: "நிலை",
      complaintId: "புகார் ID",
      totalReports: "மொத்த புகார்கள்",
      pending: "நிலுவையில்",
      inProgress: "செயல்பாட்டில்",
      resolved: "தீர்க்கப்பட்டது",
      language: "மொழியைத் தேர்ந்தெடுக்கவும்",
      help: "நாங்கள் உங்களுக்கு எப்படி உதவலாம்?",

      // HOME PAGE
      homeTitle: "சொசைட்டி சால்வ் | சமூக மேலாண்மை",
      homeEyebrow: "சிறந்த சமூகம், சிறந்த வாழ்க்கை",
      homeHeading: "உங்கள் சமூகம்.\nஎங்கள் தீர்வு.",
      homeDescription: "சமூகப் பிரச்சினைகளைப் புகாரளிக்கவும், புகார்களின் நிலையை அறியவும், உங்கள் சமூகத்துடன் இணைந்திருக்கவும்.",
      reportIssue: "பிரச்சினையைப் புகாரளிக்கவும்",
      featuresHeading: "உங்கள் சமூகத்திற்குத் தேவையான அனைத்தும்",
      featureReport: "📝 பிரச்சினைகளைப் புகாரளிக்கவும்",
      featureReportDesc: "சாலை, தண்ணீர், கழிவு மற்றும் பிற பிரச்சினைகள் குறித்து புகார் அளிக்கவும்.",
      featureTrack: "🔍 புகார்களைக் கண்காணிக்கவும்",
      featureTrackDesc: "உங்கள் புகாரின் நிலை மற்றும் புதுப்பிப்புகளைப் பார்க்கவும்.",
      featureAdmin: "🏢 நிர்வாகக் கட்டுப்பாட்டுப் பலகை",
      featureAdminDesc: "புகார்களை நிர்வகித்து சமூகத்தை ஒழுங்காக வைத்திருக்கவும்.",
      featureAI: "🤖 AI உதவி",
      featureAIDesc: "உதவி மையத்தின் மூலம் பொதுவான கேள்விகளுக்குப் பதில் பெறவும்.",
      footerText: "© 2026 Society Solve. சிறந்த சமூகங்களை உருவாக்குவோம்.",

      // TRACK PAGE
      trackingHeading: "புகார் கண்காணிப்பு",
      trackYourComplaint: "உங்கள் புகாரைக் கண்காணிக்கவும்",
      trackInstructions: "சமீபத்திய நிலையைப் பார்க்க உங்கள் புகார் ID-ஐ உள்ளிடவும்.",
      trackPlaceholder: "உதாரணம்: SS1001",
      newIssueQuestion: "புதிய புகாரைப் பதிவு செய்ய வேண்டுமா?",
      reportHere: "இங்கே பதிவு செய்யவும்",

      // LOGIN PAGE
      loginTitle: "உள்நுழைவு | SocietySolve",
      loginEyebrow: "மீண்டும் வரவேற்கிறோம்",
      loginHeading: "சொசைட்டி சால்வில் உள்நுழையவும்",
      loginDescription: "உங்கள் சமூக டாஷ்போர்டை அணுகவும்.",
      emailPlaceholder: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
      passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
      noAccount: "உங்களிடம் கணக்கு இல்லையா?",
      adminLogin: "நிர்வாகியா? நிர்வாக உள்நுழைவு"
    }
  };

  const savedLanguage = localStorage.getItem("ss_language") || "en";

  function translatePage(language) {
    const selected = translations[language] ? language : "en";

    localStorage.setItem("ss_language", selected);
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const translation = translations[selected][key];

      if (translation !== undefined) {
        element.innerHTML = translation.replace(/\n/g, "<br>");
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      const translation = translations[selected][key];

      if (translation !== undefined) {
        element.placeholder = translation;
      }
    });

    const titleElement = document.querySelector("title[data-i18n]");
    if (titleElement) {
      const titleKey = titleElement.dataset.i18n;
      if (translations[selected][titleKey]) {
        document.title = translations[selected][titleKey];
      }
    }
  }

  const selector = document.createElement("select");
  selector.id = "society-language";
  selector.setAttribute("aria-label", "Choose website language");

  selector.innerHTML = `
    <option value="en">🇬🇧 English</option>
    <option value="hi">🇮🇳 हिन्दी</option>
    <option value="kn">🇮🇳 ಕನ್ನಡ</option>
    <option value="ta">🇮🇳 தமிழ்</option>
  `;

  selector.value = savedLanguage;

  selector.style.cssText = `
    padding: 8px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: white;
    color: #172033;
    cursor: pointer;
    margin: 8px;
  `;

  selector.addEventListener("change", () => {
    translatePage(selector.value);
  });

  const nav = document.querySelector("nav");

  if (nav) {
    nav.appendChild(selector);
  } else {
    document.body.appendChild(selector);
  }

  translatePage(savedLanguage);

});
