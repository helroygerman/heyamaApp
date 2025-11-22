import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from './expo-constants';

class SocketService {
  private static instance: Socket;
  
  static getInstance(): Socket {
    if (!SocketService.instance) {
      SocketService.instance = io(SOCKET_URL, {
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
        transports: ['websocket'],
      });

      SocketService.instance.on('connect', () => {
        console.log('Socket connected:', SocketService.instance.id);
      });

      SocketService.instance.on('connect_error', (err) => {
        console.warn('Socket connect_error', err.message);
      });
    }
    return SocketService.instance;
  }
}

export const socket = SocketService.getInstance();