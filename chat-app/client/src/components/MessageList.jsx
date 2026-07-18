import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import SystemMessage from './SystemMessage';

function MessageList({ messages, currentUsername }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="message-list">
      {messages.map((msg) =>
        msg.system ? (
          <SystemMessage key={msg.id} text={msg.text} />
        ) : (
          <MessageBubble
            key={msg.id}
            message={msg}
            isOwn={msg.username === currentUsername}
          />
        )
      )}
      <div ref={bottomRef} />
    </div>
  );
}

export default MessageList;