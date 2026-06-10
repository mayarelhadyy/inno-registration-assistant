import { useEffect, useMemo, useRef, useState } from "react";
import ChatBubble from "../ui/ChatBubble";
import MatchBar from "../ui/MatchBar";
import { ECU_DEPARTMENTS, ECU_FACULTY_IMAGES } from "../../data/faculties";
import { calcMatches } from "../../data/matchLogic";

export default function Page3FacultyAdvisor({ lang, tx, formData, updateForm, goTo }) {
  const copy = tx[lang].page3;
  const [q1, setQ1] = useState(null);
  const [q2, setQ2] = useState(null);
  const [q3, setQ3] = useState(null);
  const [q4, setQ4] = useState(null);
  const [showFaculties, setShowFaculties] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [showDepts, setShowDepts] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);
  const [matches, setMatches] = useState({});
  const [voiceMsg, setVoiceMsg] = useState(copy.opening(formData.nameEn || formData.nameAr));
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [showFaculties, showDepts, selectedFaculty, selectedDept]);

  const topFacultyKey = useMemo(() => {
    const faculties = copy.faculties.map((faculty) => ({ ...faculty, pct: matches[faculty.key] || 0 })).sort((left, right) => right.pct - left.pct);
    return faculties[0]?.key;
  }, [copy.faculties, matches]);

  const selectQ1 = (value) => {
    if (q1) return;
    setQ1(value);
    window.setTimeout(() => setQ2(null), 0);
  };

  const handleQ4 = (value) => {
    setQ4(value);
    const scored = calcMatches(formData, q1, q2, q3);
    setMatches(scored);
    window.setTimeout(() => {
      setShowFaculties(true);
      setVoiceMsg(copy.recommendMsg(formData.score));
    }, 220);
  };

  const selectFaculty = (facultyKey) => {
    setSelectedFaculty(facultyKey);
    setShowDepts(false);
    setSelectedDept(null);
    setVoiceMsg(copy.deptQuestion(copy.faculties.find((faculty) => faculty.key === facultyKey)?.name));
  };

  const confirmSelection = () => {
    updateForm({
      faculty: copy.faculties.find((faculty) => faculty.key === selectedFaculty)?.name || "",
      department: selectedDept || "",
      facultyKey: selectedFaculty || "",
      matchPct: matches[selectedFaculty] || "",
    });
    goTo(4);
  };

  const facultyCards = useMemo(() => copy.faculties.map((faculty) => ({ ...faculty, pct: matches[faculty.key] || 0 })).sort((left, right) => right.pct - left.pct), [copy.faculties, matches]);

  return (
    <div className="ecu-page-layout">
      <div className="ecu-main-column">
        <div className="ecu-form ecu-faculty-advisor">
          <ChatBubble from="inno" text={copy.opening(formData.nameEn || formData.nameAr)} />
          <ChatBubble from="inno" text={copy.q1} />
          <div className="ecu-option-grid ecu-option-grid--faculties">
            {copy.q1opts.map((option) => (
              <button key={option.label} type="button" className={`ecu-option-card ${q1 === option.label ? "is-selected" : ""}`} onClick={() => selectQ1(option.label)}>
                <i className={`ti ${option.icon}`} aria-hidden="true" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          {q1 && <ChatBubble from="user" text={q1} />}
          {q1 && <ChatBubble from="inno" text={copy.q2} />}
          {q1 && (
            <div className="ecu-chip-row ecu-chip-row--wrap">
              {copy.q2opts.map((option) => (
                <button key={option.label} type="button" className={`ecu-chip ${q2 === option.label ? "is-selected" : ""}`} onClick={() => !q2 && setQ2(option.label)}>
                  <i className={`ti ${option.icon}`} aria-hidden="true" /> {option.label}
                </button>
              ))}
            </div>
          )}

          {q2 && <ChatBubble from="user" text={q2} />}
          {q2 && <ChatBubble from="inno" text={copy.q3} />}
          {q2 && (
            <div className="ecu-chip-row ecu-chip-row--wrap">
              {copy.q3opts.map((option) => (
                <button key={option.label} type="button" className={`ecu-chip ${q3 === option.label ? "is-selected" : ""}`} onClick={() => !q3 && setQ3(option.label)}>
                  <i className={`ti ${option.icon}`} aria-hidden="true" /> {option.label}
                </button>
              ))}
            </div>
          )}

          {q3 && <ChatBubble from="user" text={q3} />}
          {q3 && <ChatBubble from="inno" text={copy.q4} />}
          {q3 && (
            <div className="ecu-chip-row ecu-chip-row--wrap">
              {copy.q4opts.map((option) => (
                <button key={option.label} type="button" className={`ecu-chip ${q4 === option.label ? "is-selected" : ""}`} onClick={() => !q4 && handleQ4(option.label)}>
                  <i className={`ti ${option.icon}`} aria-hidden="true" /> {option.label}
                </button>
              ))}
            </div>
          )}

          {q4 && <ChatBubble from="user" text={q4} />}

          {showFaculties && (
            <>
              <ChatBubble from="inno" text={copy.recommendMsg(formData.score)} />
              <div className="ecu-faculty-grid">
                {facultyCards.map((faculty) => (
                  <button key={faculty.key} type="button" className={`ecu-faculty-card ${selectedFaculty === faculty.key ? "is-selected" : ""}`} onClick={() => selectFaculty(faculty.key)}>
                    <img className="ecu-faculty-card__media" src={ECU_FACULTY_IMAGES[faculty.key] || ECU_FACULTY_IMAGES.eng} alt={faculty.name} />
                    <div className="ecu-faculty-card__body">
                      <div className="ecu-faculty-card__top">
                        <div>
                          {faculty.key === topFacultyKey && !selectedFaculty && <div className="ecu-faculty-card__badge">{copy.status.topMatch}</div>}
                          {selectedFaculty === faculty.key && <div className="ecu-faculty-card__badge">{copy.status.selected}</div>}
                          <div className="ecu-faculty-card__name">{faculty.name}</div>
                        </div>
                        <div className="ecu-faculty-card__pct">{faculty.pct}%</div>
                      </div>
                      <div className="ecu-faculty-card__score">
                        <div className="ecu-faculty-card__score-label">{selectedFaculty === faculty.key ? copy.status.ready : copy.status.match}</div>
                        <MatchBar pct={faculty.pct} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {selectedFaculty && (
            <>
              <ChatBubble from="inno" text={copy.recommendDetail(copy.faculties.find((faculty) => faculty.key === selectedFaculty)?.name, formData.score, q1)} />
              <ChatBubble from="inno" text={copy.deptQuestion(copy.faculties.find((faculty) => faculty.key === selectedFaculty)?.name)} />
              {!showDepts && (
                <div className="ecu-confirm-row ecu-confirm-row--wrap">
                  <button type="button" className="ecu-primary-button ecu-primary-button--compact" onClick={() => setShowDepts(true)}>{tx[lang].common.showMe}</button>
                  <button type="button" className="ecu-secondary-button ecu-secondary-button--compact" onClick={() => setShowDepts(true)}>{tx[lang].common.skip}</button>
                </div>
              )}
              {showDepts && (
                <>
                  <div className="ecu-chip-row ecu-chip-row--wrap">
                    {(ECU_DEPARTMENTS[selectedFaculty] || []).map((department) => (
                      <button key={department} type="button" className={`ecu-chip ${selectedDept === department ? "is-selected" : ""}`} onClick={() => setSelectedDept(department)}>{department}</button>
                    ))}
                  </div>
                  {selectedDept && <ChatBubble from="inno" text={copy.deptComments[selectedDept] || copy.deptComments.default} />}
                </>
              )}
              <div className="ecu-page-action-row">
                <button type="button" className="ecu-primary-button" disabled={!selectedFaculty} onClick={confirmSelection}>{copy.confirmBtn}</button>
              </div>
            </>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>
    </div>
  );
}
