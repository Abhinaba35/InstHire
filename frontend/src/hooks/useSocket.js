import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const getSocketBase = () => {
  const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';
  return apiBase.replace(/\/api$/, '');
};

const useSocket = (user) => {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return () => {};
    }
    const socket = io(getSocketBase(), {
      auth: { userId: user.id },
    });
    socketRef.current = socket;
    return () => {
      socket.disconnect();
    };
  }, [user?.id]);

  return socketRef.current;
};

export default useSocket;

