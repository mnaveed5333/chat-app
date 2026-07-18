const {
  ROOMS,
  addUser,
  removeUser,
  getUser,
  updateUserRoom,
  getUsersInRoom,
  isUsernameTakenInRoom,
} = require('../rooms');

function timestampNow() {
  return new Date().toISOString();
}

function registerChatHandlers(io, socket) {
  socket.on('join_room', ({ username, room }) => {
    if (!username || !username.trim()) {
      socket.emit('join_error', { message: 'Username cannot be empty.' });
      return;
    }
    if (!ROOMS.includes(room)) {
      socket.emit('join_error', { message: 'Invalid room.' });
      return;
    }
    if (isUsernameTakenInRoom(username, room)) {
      socket.emit('join_error', {
        message: `Username "${username}" is already taken in ${room}.`,
      });
      return;
    }

    addUser(socket.id, username, room);
    socket.join(room);

    socket.emit('join_success', { username, room });

    socket.to(room).emit('user_joined', {
      id: `sys-${Date.now()}`,
      system: true,
      text: `${username} joined the room`,
      timestamp: timestampNow(),
    });

    io.to(room).emit('room_users', getUsersInRoom(room));
  });

  socket.on('switch_room', ({ newRoom }) => {
    const user = getUser(socket.id);
    if (!user) return;

    if (!ROOMS.includes(newRoom)) {
      socket.emit('join_error', { message: 'Invalid room.' });
      return;
    }
    if (isUsernameTakenInRoom(user.username, newRoom)) {
      socket.emit('join_error', {
        message: `Username "${user.username}" is already taken in ${newRoom}.`,
      });
      return;
    }

    const oldRoom = user.room;

    socket.leave(oldRoom);
    socket.to(oldRoom).emit('user_left', {
      id: `sys-${Date.now()}`,
      system: true,
      text: `${user.username} left the room`,
      timestamp: timestampNow(),
    });
    io.to(oldRoom).emit('room_users', getUsersInRoom(oldRoom));

    updateUserRoom(socket.id, newRoom);
    socket.join(newRoom);

    socket.emit('join_success', { username: user.username, room: newRoom });

    socket.to(newRoom).emit('user_joined', {
      id: `sys-${Date.now()}`,
      system: true,
      text: `${user.username} joined the room`,
      timestamp: timestampNow(),
    });
    io.to(newRoom).emit('room_users', getUsersInRoom(newRoom));
  });

  socket.on('send_message', ({ text }) => {
    const user = getUser(socket.id);
    if (!user || !text || !text.trim()) return;

    io.to(user.room).emit('receive_message', {
      id: `${socket.id}-${Date.now()}`,
      username: user.username,
      text: text.trim(),
      timestamp: timestampNow(),
      system: false,
    });
  });

  socket.on('typing', () => {
    const user = getUser(socket.id);
    if (!user) return;
    socket.to(user.room).emit('typing', { username: user.username });
  });

  socket.on('stop_typing', () => {
    const user = getUser(socket.id);
    if (!user) return;
    socket.to(user.room).emit('stop_typing');
  });

  socket.on('disconnect', () => {
    const user = removeUser(socket.id);
    if (!user) return;

    socket.to(user.room).emit('user_left', {
      id: `sys-${Date.now()}`,
      system: true,
      text: `${user.username} left the room`,
      timestamp: timestampNow(),
    });
    io.to(user.room).emit('room_users', getUsersInRoom(user.room));
  });
}

module.exports = registerChatHandlers;