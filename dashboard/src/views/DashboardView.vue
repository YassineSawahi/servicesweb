<template>
  <div class="view-container">
    <h2 class="view-title">Overview</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">🚗</div>
        <div class="stat-info">
          <span class="stat-value">{{ vehicleCount }}</span>
          <span class="stat-label">Vehicles Tracked</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⚠️</div>
        <div class="stat-info">
          <span class="stat-value">{{ activeIncidents }}</span>
          <span class="stat-label">Active Incidents</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🗺️</div>
        <div class="stat-info">
          <span class="stat-value">{{ zoneCount }}</span>
          <span class="stat-label">Traffic Zones</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🔔</div>
        <div class="stat-info">
          <span class="stat-value">{{ notifStore.unreadCount }}</span>
          <span class="stat-label">Unread Alerts</span>
        </div>
      </div>
    </div>

    <div class="section-header">
      <h3>Recent Incidents</h3>
    </div>
    <div v-if="loading" class="loading">Loading...</div>
    <table v-else class="data-table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Status</th>
          <th>Location</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="inc in incidents.slice(0, 5)" :key="inc.id">
          <td><span class="badge-type">{{ formatType(inc.type) }}</span></td>
          <td><span class="badge-status" :class="inc.status.toLowerCase()">{{ formatStatus(inc.status) }}</span></td>
          <td>{{ inc.lat.toFixed(4) }}, {{ inc.lng.toFixed(4) }}</td>
          <td>{{ new Date(inc.createdAt).toLocaleDateString() }}</td>
        </tr>
        <tr v-if="incidents.length === 0">
          <td colspan="4" class="empty-row">No incidents reported</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { gql } from '@apollo/client/core';
import { apolloClient } from '../lib/apollo';
import { useNotificationStore } from '../stores/notification.store';

const notifStore = useNotificationStore();
const loading = ref(false);
const incidents = ref<any[]>([]);
const vehicleCount = ref(0);
const zoneCount = ref(0);

const formatType = (type: string) => {
  const map: Record<string, string> = { 'ACCIDENT': 'Accident', 'TRAVAUX': 'Roadworks', 'ROUTE_FERMEE': 'Road Closed', 'EMBOUTEILLAGE': 'Traffic Jam' };
  return map[type] || type;
};

const formatStatus = (status: string) => {
  const map: Record<string, string> = { 'SIGNALE': 'Reported', 'EN_COURS': 'In Progress', 'RESOLU': 'Resolved' };
  return map[status] || status;
};

const activeIncidents = computed(
  () => incidents.value.filter((i) => i.status !== 'RESOLU').length
);

const DASHBOARD_QUERY = gql`
  query {
    incidents { id type status lat lng createdAt }
    vehicles { id }
    zones { id }
  }
`;

onMounted(async () => {
  loading.value = true;
  try {
    const { data } = await apolloClient.query({ query: DASHBOARD_QUERY });
    incidents.value = data.incidents || [];
    vehicleCount.value = data.vehicles?.length || 0;
    zoneCount.value = data.zones?.length || 0;
  } catch (e) {
    console.error('Gateway not reachable yet', e);
  } finally {
    loading.value = false;
  }
});
</script>
