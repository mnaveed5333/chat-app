function TypingIndicator({ typingUser }) {
  return (
    <div className="typing-indicator">
      {typingUser ? `${typingUser} is typing…` : '\u00A0'}
    </div>
  );
}

export default TypingIndicator;