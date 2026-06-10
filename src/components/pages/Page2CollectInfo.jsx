import { useEffect, useRef, useState } from "react";
import ChatBubble from "../ui/ChatBubble";

export default function Page2CollectInfo({ lang, tx, formData, setField, goTo }) {
  const copy = tx[lang].page2;
  const [mode, setMode] = useState("voice");
  const [step, setStep] = useState(0);
  const [pendingAnswer, setPendingAnswer] = useState("");
  const [awaitConfirm, setAwaitConfirm] = useState(false);
  const [messages, setMessages] = useState([{ from: "inno", text: copy.questions[0] }]);
  const [done, setDone] = useState(false);
  const [voiceInput, setVoiceInput] = useState("");
  const inputRef = useRef(null);
  const chatEndRef = useRef(null);

  const fields = ["nameAr", "nameEn", "natId", "dob", "mobile", "email", "gov", "gender", "cert", "gradYear", "score", "school", "guardName", "guardMobile"];
  const chipQuestions = { 6: copy.govChips, 7: copy.genderChips, 8: copy.certChips };
  const manualFields = [["nameAr", "nameEn"], ["natId", "dob"], ["mobile", "email"], ["gov", "gender"], ["cert", "gradYear"], ["score", "school"], ["guardName", "guardMobile"]];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const submitAnswer = (answer) => {
    if (!answer.trim()) {
      return;
    }

    setMessages((current) => [...current, { from: "user", text: answer }, { from: "inno", text: copy.confirmMsg(answer) }]);
    setPendingAnswer(answer);
    setAwaitConfirm(true);
    setVoiceInput("");
  };

  const confirmAnswer = (accepted) => {
    if (accepted) {
      setField(fields[step], pendingAnswer);
      const nextStep = step + 1;
      if (nextStep >= copy.questions.length) {
        setMessages((current) => [...current, { from: "inno", text: copy.allDoneMsg }]);
        setDone(true);
        window.setTimeout(() => goTo(3), 1200);
      } else {
        setMessages((current) => [...current, { from: "inno", text: copy.questions[nextStep] }]);
        setStep(nextStep);
      }
    } else {
      setMessages((current) => [...current, { from: "inno", text: copy.questions[step] }]);
    }

    setAwaitConfirm(false);
    setPendingAnswer("");
    window.setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="ecu-page-layout">
      <div className="ecu-main-column">
        <div className="ecu-tabbar ecu-tabbar--spaced">
          {[["voice", copy.voiceMode], ["manual", copy.manualMode]].map(([value, label]) => (
            <button key={value} type="button" className="ecu-tab" aria-pressed={mode === value} onClick={() => setMode(value)}>{label}</button>
          ))}
        </div>

        {mode === "voice" ? (
          <div className="ecu-form ecu-voice-flow">
            <div className="ecu-voice-flow__messages">
              {messages.map((message, index) => <ChatBubble key={`${message.from}-${index}`} from={message.from} text={message.text} />)}
              {awaitConfirm && (
                <div className="ecu-confirm-row">
                  <button className="ecu-primary-button ecu-primary-button--compact" type="button" onClick={() => confirmAnswer(true)}>{copy.confirmButtons.yes}</button>
                  <button className="ecu-secondary-button ecu-secondary-button--compact" type="button" onClick={() => confirmAnswer(false)}>{copy.confirmButtons.edit}</button>
                </div>
              )}
              {chipQuestions[step] && !awaitConfirm && !done && (
                <div className="ecu-chip-row">
                  {chipQuestions[step].map((option) => (
                    <button key={option} type="button" className="ecu-chip ecu-chip--ghost" onClick={() => submitAnswer(option)}>{option}</button>
                  ))}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            {!awaitConfirm && !chipQuestions[step] && !done && (
              <div className="ecu-input-row ecu-voice-flow__input-row">
                <input
                  ref={inputRef}
                  className="ecu-field"
                  placeholder={copy.inputPlaceholder(step + 1)}
                  value={voiceInput}
                  onChange={(event) => setVoiceInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      submitAnswer(voiceInput);
                    }
                  }}
                />
                <button className="ecu-primary-button ecu-icon-button" type="button" onClick={() => submitAnswer(voiceInput)}>
                  {tx[lang].common.next}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="ecu-form">
            <div className="ecu-form__grid">
              {manualFields.flat().map((field) => {
                const isFull = field === "score" || field === "school" || field === "guardMobile";
                return (
                  <div key={field} className={isFull ? "ecu-form__full" : ""}>
                    <label className="ecu-label">{copy.labels[field]}</label>
                    {field === "gov" ? (
                      <select className="ecu-select" value={formData[field]} onChange={(event) => setField(field, event.target.value)}>
                        <option value="">{tx[lang].common.select}</option>
                        {copy.govChips.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    ) : field === "gender" ? (
                      <div className="ecu-radio-group">
                        {copy.genderChips.map((option) => (
                          <label key={option} className="ecu-radio-option">
                            <input type="radio" name="gender" value={option} checked={formData.gender === option} onChange={() => setField("gender", option)} />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    ) : field === "cert" ? (
                      <select className="ecu-select" value={formData[field]} onChange={(event) => setField(field, event.target.value)}>
                        <option value="">{tx[lang].common.select}</option>
                        {copy.certChips.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    ) : (
                      <input className="ecu-field" value={formData[field]} onChange={(event) => setField(field, event.target.value)} />
                    )}
                  </div>
                );
              })}
            </div>
            <button className="ecu-primary-button ecu-page-action" type="button" onClick={() => goTo(3)}>{copy.saveBtn}</button>
          </div>
        )}
      </div>
    </div>
  );
}
