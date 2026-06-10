export default function ChatBubble({ from, text }) {
  return <div className={`ecu-chat__bubble ${from === "inno" ? "ecu-chat__bubble--inno" : "ecu-chat__bubble--user"}`}>{text}</div>;
}
