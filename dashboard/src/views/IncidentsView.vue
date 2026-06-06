<template>
  <div class="view-container">
    <div class="section-header">
      <h2 class="view-title">Incidents</h2>
      <button class="btn-primary" @click="showForm = !showForm">+ Report Incident</button>
    </div>

    <form v-if="showForm" class="inline-form" @submit.prevent="reportIncident">
      <select v-model="form.type" required>
        <option value="">Select type</option>
        <option value="ACCIDENT">Accident</option>
        <option value="TRAVAUX">Roadworks</option>
        <option value="ROUTE_FERMEE">Road Closed</option>
        <option value="EMBOUTEILLAGE">Traffic Jam</option>
      </select>
      <input v-model="form.description" placeholder="Description (optional)" />
      <input v-model.number="form.lat" type="number" step="any" placeholder="Latitude" required />
      <input v-model.number="form.lng" type="number" step="any" placeholder="Longitude" required />
      <button type="submit" class="btn-primary">Report</button>
      <button type="button" class="btn-secondary" @click="showForm = false">Cancel</button>
    </form>

    <div v-if="loading" class="loading">Loading...</div>
    <table v-else class="data-table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Description</th>
          <th>Status</th>
          <th>Location</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="inc in incidents" :key="inc.id">
          <td><span class="badge-type">{{ formatType(inc.type) }}</span></td>
          <td>{{ inc.description || '—' }}</td>
          <td><span class="badge-status" :class="inc.status.toLowerCase()">{{ formatStatus(inc.status) }}</span></td>
          <td>{{ inc.lat.toFixed(4) }}, {{ inc.lng.toFixed(4) }}</td>
          <td class="actions-cell">
            <select class="status-select" @change="(e) => updateStatus(inc.id, (e.target as HTMLSelectElement).value)" :value="inc.status">
              <option value="SIGNALE">Reported</option>
              <option value="EN_COURS">In Progress</option>
              <option value="RESOLU">Resolved</option>
            </select>
            <!-- Admin only: delete button -->
            <button v-if="auth.isAdmin" class="btn-danger-sm" @click="deleteIncident(inc.id)" title="Delete incident">🗑️</button>
          </td>
        </tr>
        <tr v-if="incidents.length === 0">
          <td colspan="5" class="empty-row">No incidents reported</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { gql } from '@apollo/client/core';
import { apolloClient } from '../lib/apollo';
import { useAuthStore } from '../stores/auth.store';

const auth = useAuthStore();
const loading = ref(false);
const incidents = ref<any[]>([]);
const showForm = ref(false);
const form = reactive({ type: '', description: '', lat: 0, lng: 0 });

const INCIDENTS_QUERY = gql`query { incidents { id type status description lat lng createdAt } }`;
const CREATE_INCIDENT = gql`mutation($input: CreateIncidentInput!) { createIncident(input: $input) { id type } }`;
const UPDATE_STATUS = gql`mutation($id: String!, $status: String!) { updateIncidentStatus(id: $id, status: $status) { id status } }`;
const BROADCAST_ALERT = gql`mutation($message: String!) { broadcastAlert(message: $message) }`;

const formatType = (type: string) => {
  const map: Record<string, string> = { 'ACCIDENT': 'Accident', 'TRAVAUX': 'Roadworks', 'ROUTE_FERMEE': 'Road Closed', 'EMBOUTEILLAGE': 'Traffic Jam' };
  return map[type] || type;
};

const formatStatus = (status: string) => {
  const map: Record<string, string> = { 'SIGNALE': 'Reported', 'EN_COURS': 'In Progress', 'RESOLU': 'Resolved' };
  return map[status] || status;
};

async function fetchIncidents() {
  loading.value = true;
  try {
    const { data } = await apolloClient.query({ query: INCIDENTS_QUERY, fetchPolicy: 'network-only' });
    incidents.value = data.incidents || [];
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
}

async function reportIncident() {
  try {
    const { data } = await apolloClient.mutate({ mutation: CREATE_INCIDENT, variables: { input: { ...form } } });
    // Broadcast real-time notification to all connected users
    const alertMsg = `🚨 New ${formatType(data.createIncident.type)} reported!`;
    await apolloClient.mutate({ mutation: BROADCAST_ALERT, variables: { message: alertMsg } });
    Object.assign(form, { type: '', description: '', lat: 0, lng: 0 });
    showForm.value = false;
    await fetchIncidents();
  } catch (e) { console.error(e); }
}

async function updateStatus(id: string, status: string) {
  try {
    await apolloClient.mutate({ mutation: UPDATE_STATUS, variables: { id, status } });
    // Notify all users of status change
    const statusLabel = formatStatus(status);
    await apolloClient.mutate({ mutation: BROADCAST_ALERT, variables: { message: `📋 Incident status updated to: ${statusLabel}` } });
    await fetchIncidents();
  } catch (e) { console.error(e); }
}

async function deleteIncident(id: string) {
  if (!confirm('Are you sure you want to delete this incident? (Admin only)')) return;
  // Since there's no delete mutation yet we'll just show a console message
  // This would be wired to a deleteIncident mutation on the backend
  console.log('Delete incident:', id);
  alert('Delete functionality requires an Admin-only backend mutation. See project review for details.');
}

onMounted(fetchIncidents);
</script>
