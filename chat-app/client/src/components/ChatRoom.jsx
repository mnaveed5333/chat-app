import { useState } from 'react';
import RoomSidebar from './RoomSidebar';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import OnlineUsers from './OnlineUsers';
import TypingIndicator from './TypingIndicator';

function ChatRoom({ chat }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    connected,
    username,
    room,
    messages,
    onlineUsers,
    typingUser,
    switchRoom,
    sendMessage,
    sendTyping,
    sendStopTyping,
  } = chat;

  return (
    <div className="chat-room">
      {!connected && <div className="reconnect-banner">Reconnecting…</div>}

      <div className="chat-topbar">
        <button className="drawer-toggle" onClick={() => setDrawerOpen((o) => !o)}>
          ☰ {room}
        </button>
        <span className="current-user">Signed in as {username}</span>
      </div>

      <div className="chat-body">
        <div className={`sidebar-panel ${drawerOpen ? 'open' : ''}`}>
          <RoomSidebar
            currentRoom={room}
            onSwitchRoom={(r) => {
              switchRoom(r);
              setDrawerOpen(false);
            }}
          />
          <OnlineUsers users={onlineUsers} />
        </div>

        <div className="main-panel">
          <MessageList messages={messages} currentUsername={username} />
          <TypingIndicator typingUser={typingUser} />
          <MessageInput
            onSend={sendMessage}
            onTyping={sendTyping}
            onStopTyping={sendStopTyping}
          />
        </div>
      </div>
    </div>
  );
}

export default ChatRoom;