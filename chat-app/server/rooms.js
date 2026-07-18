const ROOMS = ['General', 'Random', 'Tech Talk'];

// socketId -> { username, room }
const users = new Map();

function addUser(socketId, username, room) {
  users.set(socketId, { username, room });
}

function removeUser(socketId) {
  const user = users.get(socketId);
  users.delete(socketId);
  return user;
}

function getUser(socketId) {
  return users.get(socketId);
}

function updateUserRoom(socketId, room) {
  const user = users.get(socketId);
  if (user) user.room = room;
}

function getUsersInRoom(room) {
  const list = [];
  for (const [id, user] of users.entries()) {
    if (user.room === room) list.push({ id, username: user.username });
  }
  return list;
}

function isUsernameTakenInRoom(username, room, excludeSocketId = null) {
  for (const [id, user] of users.entries()) {
    if (
      id !== excludeSocketId &&
      user.room === room &&
      user.username.toLowerCase() === username.toLowerCase()
    ) {
      return true;
    }
  }
  return false;
}

module.exports = {
  ROOMS,
  addUser,
  removeUser,
  getUser,
  updateUserRoom,
  getUsersInRoom,
  isUsernameTakenInRoom,
};