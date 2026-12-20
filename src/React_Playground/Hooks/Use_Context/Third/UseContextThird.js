import { createContext, useContext, useState } from "react";
const LanguageContext = createContext();
function Greeting() { const { language, setLanguage } = useContext(LanguageContext); return <div><p>{language === "en" ? "Welcome to the dashboard" : "डॅशबोर्डमध्ये आपले स्वागत आहे"}</p><button onClick={() => setLanguage(v => v === "en" ? "mr" : "en")}>Change language</button></div>; }
export default function UseContextThird() { const [language, setLanguage] = useState("en"); return <section><h2>useContext 03 - Language Preference</h2><LanguageContext.Provider value={{ language, setLanguage }}><Greeting /></LanguageContext.Provider></section>; }
