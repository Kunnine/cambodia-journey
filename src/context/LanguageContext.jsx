
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  // Save selected language and update document language
  useEffect(() => {
    localStorage.setItem("language", language);

    document.documentElement.lang = language;
    document.body.lang = language;
    document.body.dataset.language = language;
  }, [language]);

  // Switch between English and Khmer
  const changeLanguage = () => {
    setLanguage((currentLanguage) =>
      currentLanguage === "en" ? "km" : "en"
    );
  };

  const value = {
    language,
    setLanguage,
    changeLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
