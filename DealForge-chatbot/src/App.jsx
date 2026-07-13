import ChatWindow from "./components/chat/ChatWindow";
import ChatHeader from "./components/chat/ChatHeader";

export default function App() {
  return (
    <div className="app-shell">
      <div className="app-card">
        <ChatHeader />
        <ChatWindow />
      </div>
    </div>
  );
}