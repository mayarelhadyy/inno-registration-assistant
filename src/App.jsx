import { useEffect, useRef, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ProgressBar from "./components/layout/ProgressBar";
import Page1Welcome from "./components/pages/Page1Welcome";
import Page2CollectInfo from "./components/pages/Page2CollectInfo";
import Page3FacultyAdvisor from "./components/pages/Page3FacultyAdvisor";
import Page4Review from "./components/pages/Page4Review";
import Page5Print from "./components/pages/Page5Print";
import Page6Feedback from "./components/pages/Page6Feedback";
import { translations } from "./data/translations";
import { useFormData } from "./hooks/useFormData";

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState(1);
  const [transitioning, setTransitioning] = useState(false);
  const timeoutRef = useRef(null);
  const refNo = useRef(`ECU-2025-${Math.floor(1000 + Math.random() * 9000)}`).current;
  const { formData, setField, updateForm, resetForm } = useFormData();

  const uiLang = translations[lang] ? lang : "en";

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const goTo = (nextPage) => {
    if (nextPage === page) {
      return;
    }

    setTransitioning(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setPage(nextPage);
      setTransitioning(false);
    }, 180);
  };

  const reset = () => {
    resetForm();
    setPage(1);
  };

  return (
    <div className="ecu-shell" dir={uiLang === "ar" ? "rtl" : "ltr"}>
      <Navbar lang={uiLang} setLang={setLang} tx={translations} onGoHome={() => goTo(1)} />
      {page > 1 && (
        <div className="ecu-nav-bar-top no-print">
          {page >= 2 && page <= 5 && (
            <button type="button" className="ecu-nav-btn" onClick={() => goTo(page - 1)}>
              ← Back
            </button>
          )}
          {page >= 2 && page <= 6 && (
            <button type="button" className="ecu-nav-btn" onClick={reset}>
              Home
            </button>
          )}
        </div>
      )}
      {page > 1 && <ProgressBar step={page} lang={uiLang} tx={translations} goTo={goTo} />}
      <main className="ecu-page ecu-page__transition" aria-busy={transitioning}>
        {page === 1 && <Page1Welcome lang={uiLang} tx={translations} goTo={goTo} />}
        {page === 2 && <Page2CollectInfo lang={uiLang} tx={translations} formData={formData} setField={setField} goTo={goTo} />}
        {page === 3 && <Page3FacultyAdvisor lang={uiLang} tx={translations} formData={formData} updateForm={updateForm} goTo={goTo} />}
        {page === 4 && <Page4Review lang={uiLang} tx={translations} formData={formData} goTo={goTo} />}
        {page === 5 && <Page5Print lang={uiLang} tx={translations} formData={formData} refNo={refNo} goTo={goTo} />}
        {page === 6 && <Page6Feedback lang={uiLang} tx={translations} formData={formData} refNo={refNo} onReset={reset} />}
      </main>
      <Footer lang={uiLang} tx={translations} />
      {transitioning && (
        <div className="ecu-spinner-mask" aria-hidden="true">
          <div className="ecu-spinner" />
        </div>
      )}
    </div>
  );
}