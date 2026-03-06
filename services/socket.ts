import { io, Socket } from 'socket.io-client';

// Replace with your backend URL
const SOCKET_URL = 'http://YOUR_BACKEND_IP:3000';

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: false, // Prevents automatic connection before auth is ready
  reconnection: true,
});

export const connectSocket = () => {
  if (!socket.connected) {
    socket.connect();
  }
};

export const disconnectSocket = () => {
  if (socket.connected) {
    socket.disconnect();
  }
};
