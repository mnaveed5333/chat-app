function OnlineUsers({ users }) {
  return (
    <div className="online-users">
      <h2>Online ({users.length})</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
}

export default OnlineUsers;