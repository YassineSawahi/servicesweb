import { defineStore } from 'pinia';
import { ref } from 'vue';
import { io, Socket } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_NOTIFICATION_WS_URL || 'http://localhost:3004';

interface Notification {
  id: string;
  userId: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const useNotificationStore = defineStore('notifications', () => {
  const notifications = ref<Notification[]>([]);
  const unreadCount = ref(0);
  let socket: Socket | null = null;

  function connect(userId: string) {
    socket = io(`${WS_URL}/notifications`, { transports: ['websocket'] });

    socket.on('connect', () => {
      socket!.emit('join', userId);
    });

    socket.on('notification', (notification: Notification) => {
      notifications.value.unshift(notification);
      unreadCount.value++;
    });
  }

  function disconnect() {
    socket?.disconnect();
    socket = null;
  }

  function markRead() {
    unreadCount.value = 0;
  }

  return { notifications, unreadCount, connect, disconnect, markRead };
});
