import { useState } from 'react';
import { ROOMS } from '../socket';

function JoinScreen({ joinRoom, joinError }) {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState(ROOMS[0]);
  const [localError, setLocalError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setLocalError('Please enter a username.');
      return;
    }
    setLocalError('');
    joinRoom(trimmed, room);
  }

  return (
    <div className="join-screen">
      <form className="join-card" onSubmit={handleSubmit}>
        <h1>Join Chat</h1>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter a username"
          autoComplete="off"
        />

        <label htmlFor="room">Room</label>
        <select id="room" value={room} onChange={(e) => setRoom(e.target.value)}>
          {ROOMS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        {(localError || joinError) && (
          <p className="join-error">{localError || joinError}</p>
        )}

        <button type="submit">Join Room</button>
      </form>
    </div>
  );
}

export default JoinScreen;