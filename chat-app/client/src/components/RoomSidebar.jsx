import { ROOMS } from '../socket';

function RoomSidebar({ currentRoom, onSwitchRoom }) {
  return (
    <div className="room-sidebar">
      <h2>Rooms</h2>
      <ul>
        {ROOMS.map((r) => (
          <li
            key={r}
            className={r === currentRoom ? 'active-room' : ''}
            onClick={() => {
              if (r !== currentRoom) onSwitchRoom(r);
            }}
          >
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RoomSidebar;