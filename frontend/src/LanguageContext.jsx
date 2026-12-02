
import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  English: {
    home: 'Home',
    categories: 'Categories',
    about: 'About',
    learning: 'Learning',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    explore: 'Explore Businesses',
    allBusinesses: 'All Businesses',
    search: 'Search businesses...',
    sendInquiry: 'Send Inquiry',
    businessName: 'Business Name',
    ownerName: 'Owner Name',
    address: 'Address',
    services: 'Services',
    products: 'Products',
    price: 'Price',
    noBusinesses: 'No businesses available yet',
    welcome: 'Welcome to Aatmanirbhar Nari'
  },

  Marathi: {
    home: 'मुख्यपृष्ठ',
    categories: 'व्यवसाय प्रकार',
    about: 'आमच्याबद्दल',
    learning: 'शिका',
    login: 'लॉगिन',
    register: 'नोंदणी करा',
    logout: 'बाहेर पडा',
    explore: 'व्यवसाय शोधा',
    allBusinesses: 'सर्व व्यवसाय',
    search: 'व्यवसाय शोधा...',
    sendInquiry: 'चौकशी पाठवा',
    businessName: 'व्यवसायाचे नाव',
    ownerName: 'मालकाचे नाव',
    address: 'पत्ता',
    services: 'सेवा',
    products: 'उत्पादने',
    price: 'किंमत',
    noBusinesses: 'सध्या कोणताही व्यवसाय उपलब्ध नाही',
    welcome: 'आत्मनिर्भर नारीमध्ये आपले स्वागत आहे'
  },

  Hindi: {
    home: 'होम',
    categories: 'व्यवसाय की श्रेणियाँ',
    about: 'हमारे बारे में',
    learning: 'सीखें',
    login: 'लॉगिन',
    register: 'रजिस्टर करें',
    logout: 'लॉग आउट',
    explore: 'व्यवसाय खोजें',
    allBusinesses: 'सभी व्यवसाय',
    search: 'व्यवसाय खोजें...',
    sendInquiry: 'पूछताछ भेजें',
    businessName: 'व्यवसाय का नाम',
    ownerName: 'मालिक का नाम',
    address: 'पता',
    services: 'सेवाएँ',
    products: 'उत्पाद',
    price: 'कीमत',
    noBusinesses: 'अभी कोई व्यवसाय उपलब्ध नहीं है',
    welcome: 'आत्मनिर्भर नारी में आपका स्वागत है'
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('websiteLanguage') || 'English'
  );

  useEffect(() => {
    localStorage.setItem('websiteLanguage', language);
  }, [language]);

  const t = (key) => translations[language]?.[key] || translations.English[key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
