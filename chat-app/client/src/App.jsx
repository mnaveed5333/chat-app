import useChatSocket from './hooks/useChatSocket';
import JoinScreen from './components/JoinScreen';
import ChatRoom from './components/ChatRoom';
import './index.css';

function App() {
  const chat = useChatSocket();

  return (
    <div className="app">
      {!chat.joined ? (
        <JoinScreen joinRoom={chat.joinRoom} joinError={chat.joinError} />
      ) : (
        <ChatRoom chat={chat} />
      )}
    </div>
  );
}

export default App;