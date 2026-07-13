import { formatDate } from "../../utils/formatDate";

export default function MessageBubble({ message }) {
  return (
    <div className={`message-row ${message.role}`}>
      <div className={`message-bubble ${message.role}`}>
        <div>{message.content}</div>
        <div className="message-meta">{formatDate(message.timestamp)}</div>
      </div>
    </div>
  );
}