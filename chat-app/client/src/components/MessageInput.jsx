import { useState } from 'react';

function MessageInput({ onSend, onTyping, onStopTyping }) {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
    if (e.target.value.trim()) onTyping();
    else onStopTyping();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
    onStopTyping();
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type a message…"
        autoComplete="off"
      />
      <button type="submit">Send</button>
    </form>
  );
}

export default MessageInput;