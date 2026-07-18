import { useEffect, useRef, useState, useCallback } from 'react';
import { socket } from '../socket';

export default function useChatSocket() {
  const [connected, setConnected] = useState(socket.connected);
  const [joined, setJoined] = useState(false);
  const [joinError, setJoinError] = useState(null);
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);

  const typingTimeoutRef = useRef(null);
  const credentialsRef = useRef({ username: '', room: '' });

  useEffect(() => {
    function onConnect() {
      setConnected(true);
      const { username: u, room: r } = credentialsRef.current;
      if (u && r) {
        socket.emit('join_room', { username: u, room: r });
      }
    }

    function onDisconnect() {
      setConnected(false);
    }

    function onJoinSuccess({ username: u, room: r }) {
      credentialsRef.current = { username: u, room: r };
      setUsername(u);
      setRoom(r);
      setJoined(true);
      setJoinError(null);
      setMessages([]);
    }

    function onJoinError({ message }) {
      setJoinError(message);
    }

    function onReceiveMessage(msg) {
      setMessages((prev) => [...prev, msg]);
    }

    function onSystemMessage(msg) {
      setMessages((prev) => [...prev, msg]);
    }

    function onRoomUsers(users) {
      setOnlineUsers(users);
    }

    function onTyping({ username: typer }) {
      setTypingUser(typer);
    }

    function onStopTyping() {
      setTypingUser(null);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('join_success', onJoinSuccess);
    socket.on('join_error', onJoinError);
    socket.on('receive_message', onReceiveMessage);
    socket.on('user_joined', onSystemMessage);
    socket.on('user_left', onSystemMessage);
    socket.on('room_users', onRoomUsers);
    socket.on('typing', onTyping);
    socket.on('stop_typing', onStopTyping);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('join_success', onJoinSuccess);
      socket.off('join_error', onJoinError);
      socket.off('receive_message', onReceiveMessage);
      socket.off('user_joined', onSystemMessage);
      socket.off('user_left', onSystemMessage);
      socket.off('room_users', onRoomUsers);
      socket.off('typing', onTyping);
      socket.off('stop_typing', onStopTyping);
    };
  }, []);

  const joinRoom = useCallback((usernameInput, roomInput) => {
    setJoinError(null);
    if (!socket.connected) socket.connect();
    socket.emit('join_room', { username: usernameInput, room: roomInput });
  }, []);

  const switchRoom = useCallback((newRoom) => {
    setMessages([]);
    setTypingUser(null);
    socket.emit('switch_room', { newRoom });
  }, []);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;
    socket.emit('send_message', { text });
  }, []);

  const sendTyping = useCallback(() => {
    socket.emit('typing');
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop_typing');
    }, 2000);
  }, []);

  const sendStopTyping = useCallback(() => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    socket.emit('stop_typing');
  }, []);

  return {
    connected,
    joined,
    joinError,
    username,
    room,
    messages,
    onlineUsers,
    typingUser,
    joinRoom,
    switchRoom,
    sendMessage,
    sendTyping,
    sendStopTyping,
  };
}