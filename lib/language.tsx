"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "en" | "hi";

const translations: Record<string, string> = {
  "Luxury Villa & Resort": "लक्ज़री विला और रिसॉर्ट",
  "Open navigation menu": "नेविगेशन मेनू खोलें",
  "Close navigation menu": "नेविगेशन मेनू बंद करें",
  "Main navigation": "मुख्य नेविगेशन",
  Home: "होम",
  About: "हमारे बारे में",
  Rooms: "कमरे",
  Services: "सुविधाएँ",
  Gallery: "गैलरी",
  Reviews: "समीक्षाएँ",
  Contact: "संपर्क",
  "Book Now": "अभी बुक करें",
  "Choose language": "भाषा चुनें",
  "Luxury, Nature & Peace": "लग्ज़री, प्रकृति और सुकून",
  "Visit Niwasa Villa location in Google Maps": "Google Maps में Niwasa Villa का स्थान देखें",
  "Visit Us": "हमसे मिलें",
  "Quick Links": "महत्वपूर्ण लिंक",
  "All rights reserved.": "सर्वाधिकार सुरक्षित।",
  "Developed by": "निर्माता",
  "WELCOME TO NIWASA VILLA": "NIWASA VILLA में आपका स्वागत है",
  Experience: "अनुभव करें",
  "Luxury & Tranquility": "लग्ज़री और सुकून",
  "Escape to a world of comfort, nature and elegance at our beautiful villa.": "हमारे खूबसूरत विला में आराम, प्रकृति और सुंदरता की दुनिया का आनंद लें।",
  "OUR ACCOMMODATION": "हमारे आवास",
  "Discover Our Rooms": "हमारे कमरे देखें",
  "Comfortable luxury room with beautiful interiors.": "सुंदर सजावट वाला आरामदायक और लग्ज़री कमरा।",
  "Premium accommodation with additional comfort.": "अतिरिक्त सुविधाओं के साथ प्रीमियम आवास।",
  "Spacious luxury suite for a memorable stay.": "यादगार प्रवास के लिए विशाल लग्ज़री सुइट।",
  "Private villa for a peaceful holiday.": "सुकून भरी छुट्टी के लिए निजी विला।",
  "WHAT WE OFFER": "हमारी सुविधाएँ",
  "Our Services": "हमारी सेवाएँ",
  "Spa & Wellness": "स्पा और वेलनेस",
  "Infinity Swimming Pool": "इन्फिनिटी स्विमिंग पूल",
  "Fine Dining": "उत्तम भोजन",
  "Nature Activities": "प्रकृति से जुड़ी गतिविधियाँ",
  "Events & Banquet": "कार्यक्रम और बैंक्वेट",
  "24/7 Guest Assistance": "24/7 मेहमान सहायता",
  "Your Perfect Stay Awaits": "आपका बेहतरीन प्रवास आपका इंतज़ार कर रहा है",
  "Relax, enjoy and create unforgettable memories.": "आराम करें, आनंद लें और यादगार पल बनाएँ।",
  "Reserve Your Room": "अपना कमरा आरक्षित करें",
  "DISCOVER OUR STORY": "हमारी कहानी जानें",
  "About Niwasa Villa": "Niwasa Villa के बारे में",
  "Home / About": "होम / हमारे बारे में",
  "THE NIWASA EXPERIENCE": "NIWASA का अनुभव",
  "A Refined Retreat, Rooted in Nature": "प्रकृति से जुड़ा एक सुकून भरा ठिकाना",
  "Every stay at Niwasa Villa brings together thoughtfully appointed rooms, attentive hospitality, and the calm of a natural setting, creating a welcoming retreat for family holidays, meaningful celebrations, and restorative escapes.": "Niwasa Villa में हर प्रवास में सुसज्जित कमरे, आत्मीय मेहमाननवाज़ी और प्राकृतिक वातावरण का सुकून मिलता है। परिवार की छुट्टियों, खास जश्न और तरोताज़ा करने वाले अवकाश के लिए यह एक स्वागतयोग्य ठिकाना है।",
  "COMFORT & LUXURY": "आराम और लग्ज़री",
  "Our Rooms": "हमारे कमरे",
  "Home / Rooms": "होम / कमरे",
  ACCOMMODATION: "आवास",
  "Choose Your Perfect Stay": "अपने लिए बेहतरीन प्रवास चुनें",
  "Book Your Stay": "अपना प्रवास बुक करें",
  "RESERVE YOUR STAY": "अपना प्रवास आरक्षित करें",
  "Plan Your Stay at Niwasa Villa": "Niwasa Villa में अपने प्रवास की योजना बनाएँ",
  "Share a few details about your visit, and our team will be in touch to help arrange a stay that suits you.": "अपनी यात्रा की कुछ जानकारी दें। हमारी टीम आपसे संपर्क करके आपके लिए उपयुक्त प्रवास की व्यवस्था करेगी।",
  "SLOW DOWN. STAY AWHILE.": "रफ़्तार धीमी करें, कुछ दिन ठहरें",
  "The Niwasa Experience": "Niwasa का अनुभव",
  "Home / Services": "होम / सुविधाएँ",
  "MADE FOR YOUR MOMENTS": "आपके खास पलों के लिए",
  "Make this stay your own": "अपने प्रवास को खास बनाएँ",
  "A little time for yourself, a long meal, or a celebration with everyone you love.": "अपने लिए थोड़ा समय, साथ में लंबा भोजन या अपनों के साथ जश्न।",
  "A PAUSE FOR YOU": "आपके लिए सुकून का पल",
  "Let the day's rush fall away with a little time for rest and self-care.": "आराम और खुद की देखभाल के लिए थोड़ा समय निकालकर दिनभर की भागदौड़ भूल जाएँ।",
  "BY THE WATER": "पानी के किनारे",
  "Cool water, open skies, and an afternoon with nowhere else to be.": "ठंडा पानी, खुला आसमान और सुकून भरी दोपहर।",
  "GATHER & SAVOUR": "मिलें और स्वाद लें",
  "Come together over a good meal and let the conversation linger.": "स्वादिष्ट भोजन के साथ मिलें और बातचीत का आनंद लें।",
  "A BREATH OF NATURE": "प्रकृति की ताज़गी",
  "Step outside, take in the greenery, and follow a slower path.": "बाहर निकलें, हरियाली का आनंद लें और सुकून भरी राह चुनें।",
  "MOMENTS TO MARK": "यादगार पल",
  "Bring your favourite people together for a celebration to remember.": "यादगार जश्न के लिए अपने प्रियजनों को साथ लाएँ।",
  "ALWAYS WITH YOU": "हमेशा आपकी सेवा में",
  "From arrival to the little details, our team is here day and night.": "आगमन से लेकर हर छोटी ज़रूरत तक, हमारी टीम दिन-रात आपकी सेवा में है।",
  "Plan your stay": "अपने प्रवास की योजना बनाएँ",
  "Book a stay to enjoy": "का आनंद लेने के लिए प्रवास बुक करें",
  "Your next favourite memory starts here": "आपकी अगली पसंदीदा याद यहाँ से शुरू होती है",
  "Choose your dates, and let us help you plan the rest.": "अपनी तारीखें चुनें और बाकी योजना बनाने में हमें मदद करने दें।",
  "OUR BEAUTIFUL PROPERTY": "हमारी खूबसूरत संपत्ति",
  "Niwasa Villa gallery": "Niwasa Villa गैलरी",
  "Photo Gallery": "फोटो गैलरी",
  "Home / Gallery": "होम / गैलरी",
  "EXPLORE NIWASA VILLA": "NIWASA VILLA देखें",
  "A Glimpse of Paradise": "स्वर्ग की एक झलक",
  "GUEST STORIES": "मेहमानों के अनुभव",
  "Home / Reviews": "होम / समीक्षाएँ",
  "A STAY TO REMEMBER": "यादगार प्रवास",
  "Every stay has a story": "हर प्रवास की अपनी कहानी है",
  "Read what our guests have shared, or leave a review about your own time at Niwasa Villa.": "हमारे मेहमानों के अनुभव पढ़ें या Niwasa Villa में अपने प्रवास की समीक्षा साझा करें।",
  "Guest experiences": "मेहमानों के अनुभव",
  "KIND WORDS": "मेहमानों के विचार",
  review: "समीक्षा",
  reviews: "समीक्षाएँ",
  "Loading reviews…": "समीक्षाएँ लोड हो रही हैं…",
  "Unable to load reviews.": "समीक्षाएँ लोड नहीं हो सकीं।",
  "Be the first to share your stay": "अपने प्रवास का अनुभव साझा करने वाले पहले व्यक्ति बनें",
  "Your experience can help future guests plan their visit.": "आपका अनुभव अन्य मेहमानों को अपनी यात्रा की योजना बनाने में मदद कर सकता है।",
  "YOUR STORY MATTERS": "आपकी कहानी मायने रखती है",
  "Share your experience": "अपना अनुभव साझा करें",
  "Stayed at Niwasa Villa? Tell other guests what you loved.": "Niwasa Villa में ठहरे थे? अन्य मेहमानों को बताएँ कि आपको क्या पसंद आया।",
  "Your name": "आपका नाम",
  "Enter your name": "अपना नाम लिखें",
  "Your rating": "आपकी रेटिंग",
  star: "स्टार",
  stars: "स्टार",
  "out of 5 stars": "में से 5 स्टार",
  "Your review": "आपकी समीक्षा",
  "What made your stay special?": "आपका प्रवास खास किस वजह से रहा?",
  "Unable to submit your review.": "आपकी समीक्षा सबमिट नहीं हो सकी।",
  "Thank you! Your review has been shared.": "धन्यवाद! आपकी समीक्षा साझा कर दी गई है।",
  "Submitting…": "सबमिट हो रहा है…",
  "Submit review": "समीक्षा सबमिट करें",
  "GET IN TOUCH": "संपर्क करें",
  "Let's Plan Your Stay": "अपने प्रवास की योजना बनाएँ",
  "Home / Contact": "होम / संपर्क",
  "GUEST ENQUIRIES": "मेहमानों की पूछताछ",
  "We're here to make your visit memorable": "आपकी यात्रा को यादगार बनाने के लिए हम यहाँ हैं",
  "Share your travel plans or ask us anything about rooms, dining, celebrations and experiences at Niwasa Villa.": "अपनी यात्रा की योजना साझा करें या Niwasa Villa के कमरों, भोजन, समारोहों और अनुभवों के बारे में पूछें।",
  "Open Niwasa Villa location in Google Maps": "Google Maps में Niwasa Villa का स्थान खोलें",
  "Open in Google Maps": "Google Maps में खोलें",
  "Call Our Team": "हमारी टीम को कॉल करें",
  "Email Us": "हमें ईमेल करें",
  "Guest assistance": "मेहमान सहायता",
  "Available 24 hours": "24 घंटे उपलब्ध",
  "SEND A MESSAGE": "संदेश भेजें",
  "How can we help?": "हम आपकी क्या मदद कर सकते हैं?",
  "Full name": "पूरा नाम",
  "Email address": "ईमेल पता",
  "What would you like to discuss?": "आप किस बारे में बात करना चाहेंगे?",
  "Room enquiry, celebration, dining...": "कमरे की पूछताछ, समारोह, भोजन...",
  "Your message": "आपका संदेश",
  "Tell us your dates, group size or any special request...": "अपनी तारीखें, समूह का आकार या कोई खास अनुरोध बताएँ...",
  "Sending...": "भेजा जा रहा है...",
  "Send Enquiry": "पूछताछ भेजें",
  "Thank you! Your message has been sent.": "धन्यवाद! आपका संदेश भेज दिया गया है।",
  "Unable to send message.": "संदेश भेजा नहीं जा सका।",
  "The enquiry service is temporarily unavailable.": "पूछताछ सेवा अभी अस्थायी रूप से उपलब्ध नहीं है।",
  "The booking service is temporarily unavailable.": "बुकिंग सेवा अभी अस्थायी रूप से उपलब्ध नहीं है।",
  "Reviews are temporarily unavailable.": "समीक्षाएँ अभी अस्थायी रूप से उपलब्ध नहीं हैं।",
  "Reviews are temporarily unavailable. Please try again.": "समीक्षाएँ अभी अस्थायी रूप से उपलब्ध नहीं हैं। कृपया फिर से कोशिश करें।",
  "Message sending failed": "संदेश भेजने में विफल।",
  "Something went wrong": "कुछ गड़बड़ हुई।",
  "All required fields must be filled.": "सभी आवश्यक जानकारी भरें।",
  "Please fill all required fields.": "कृपया सभी आवश्यक जानकारी भरें।",
  "Invalid booking dates.": "बुकिंग की तारीखें मान्य नहीं हैं।",
  "Invalid guest count.": "मेहमानों की संख्या मान्य नहीं है।",
  "Server error. Please try again.": "सर्वर में समस्या है। कृपया फिर से कोशिश करें।",
  "Booking submitted successfully!": "बुकिंग सफलतापूर्वक सबमिट हो गई!",
  "Please submit a valid review.": "कृपया मान्य समीक्षा सबमिट करें।",
  "Enter your name, choose 1–5 stars, and write 10–1,200 characters.": "अपना नाम लिखें, 1–5 स्टार चुनें और 10–1,200 अक्षर लिखें।",
  "Unable to save your review. Please try again.": "समीक्षा सेव नहीं हो सकी। कृपया फिर से कोशिश करें।",
  "you@example.com": "you@example.com",
  "Full Name": "पूरा नाम",
  "Email Address": "ईमेल पता",
  "Phone Number": "फ़ोन नंबर",
  "Select Room Type": "कमरे का प्रकार चुनें",
  "Deluxe Room": "डीलक्स कमरा",
  "Premium Room": "प्रीमियम कमरा",
  "Luxury Suite": "लग्ज़री सुइट",
  "Private Villa": "निजी विला",
  "Check-in Date": "आगमन की तारीख",
  "Check-out Date": "प्रस्थान की तारीख",
  "Number of Guests": "मेहमानों की संख्या",
  "Special Requests (Optional)": "विशेष अनुरोध (वैकल्पिक)",
  "Submitting...": "सबमिट हो रहा है...",
  "Confirm Booking": "बुकिंग की पुष्टि करें",
  "Your booking request was submitted successfully!": "आपका बुकिंग अनुरोध सफलतापूर्वक सबमिट हो गया!",
  "Booking failed": "बुकिंग विफल रही",
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const languageListeners = new Set<() => void>();

function getLanguageSnapshot(): Language {
  if (typeof window === "undefined") return "en";

  const savedLanguage = window.localStorage.getItem("niwasa-language");
  if (savedLanguage === "hi" || savedLanguage === "en") return savedLanguage;

  const locales = navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  return locales.some((locale) => locale.toLowerCase().startsWith("hi"))
    ? "hi"
    : "en";
}

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function saveLanguage(language: Language) {
  window.localStorage.setItem("niwasa-language", language);
  languageListeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    () => "en" as Language
  );

  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: saveLanguage,
      t: (text) => (language === "hi" ? translations[text] ?? text : text),
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
