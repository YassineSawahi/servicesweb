<template>
  <div class="app-container">
    <template v-if="auth.isAuthenticated">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="logo">
          <span class="logo-icon">🚦</span>
          <span class="logo-text">TrafficOS</span>
        </div>
        <nav class="nav">
          <RouterLink class="nav-item" to="/">
            <span>📊</span> Dashboard
          </RouterLink>
          <RouterLink class="nav-item" to="/vehicles">
            <span>🚗</span> Vehicles
          </RouterLink>
          <RouterLink class="nav-item" to="/traffic">
            <span>🗺️</span> Traffic Zones
          </RouterLink>
          <RouterLink class="nav-item" to="/incidents">
            <span>⚠️</span> Incidents
          </RouterLink>
        </nav>
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="user-avatar">{{ auth.userEmail?.[0]?.toUpperCase() }}</div>
            <div>
              <div class="user-email">{{ auth.userEmail }}</div>
              <div class="role-badge" :class="auth.userRole?.toLowerCase()">{{ auth.userRole }}</div>
            </div>
          </div>
          <button class="logout-btn" @click="logout">Logout</button>
        </div>
      </aside>

      <!-- Main content -->
      <main class="main-content">
        <header class="top-bar">
          <div class="top-bar-title">
            <RouterLink to="/">Dashboard</RouterLink>
          </div>
          <div class="top-bar-actions">
            <div class="notification-bell" @click="toggleNotifications">
              <span>🔔</span>
              <span v-if="notifStore.unreadCount" class="badge">{{ notifStore.unreadCount }}</span>
            </div>
          </div>
        </header>

        <!-- Notification dropdown -->
        <div class="notifications-panel" v-if="showNotifications" @click.self="showNotifications = false">
          <div class="notifications-content">
            <h3>Notifications</h3>
            <div v-if="notifStore.notifications.length === 0" class="empty">No notifications yet</div>
            <div v-for="n in notifStore.notifications" :key="n.id" class="notif-item">
              <span class="notif-dot" :class="{ unread: !n.isRead }"></span>
              <div>
                <p>{{ n.message }}</p>
                <small>{{ new Date(n.createdAt).toLocaleString() }}</small>
              </div>
            </div>
          </div>
        </div>

        <div class="page-content">
          <RouterView />
        </div>
      </main>
    </template>

    <!-- Not authenticated -->
    <template v-else>
      <RouterView />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth.store';
import { useNotificationStore } from '../stores/notification.store';

const auth = useAuthStore();
const notifStore = useNotificationStore();
const router = useRouter();
const showNotifications = ref(false);

function toggleNotifications() {
  showNotifications.value = !showNotifications.value;
  if (showNotifications.value) notifStore.markRead();
}

function logout() {
  notifStore.disconnect();
  auth.logout();
  router.push('/login');
}

onMounted(() => {
  if (auth.isAuthenticated) {
    const userId = auth.userId || auth.userEmail || '';
    notifStore.connect(userId);
  }
});

onUnmounted(() => {
  notifStore.disconnect();
});
</script>
