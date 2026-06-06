<template>
  <div class="view-container">
    <div class="section-header">
      <h2 class="view-title">Traffic Zones</h2>
      <button class="btn-primary" @click="showForm = !showForm">+ Create Zone</button>
    </div>

    <form v-if="showForm" class="inline-form" @submit.prevent="createZone">
      <input v-model="newZoneName" placeholder="Zone name" required />
      <button type="submit" class="btn-primary">Create</button>
      <button type="button" class="btn-secondary" @click="showForm = false">Cancel</button>
    </form>

    <div v-if="loading" class="loading">Loading...</div>
    <div v-else class="zones-grid">
      <div v-for="zone in zones" :key="zone.id" class="zone-card">
        <div class="zone-name">{{ zone.name }}</div>
        <div class="zone-density-bar">
          <div class="zone-density-fill" :style="{ width: (zone.density * 100) + '%' }"
            :class="zone.congestionLevel.toLowerCase()">
          </div>
        </div>
        <div class="zone-meta">
          <span class="zone-density-label">{{ (zone.density * 100).toFixed(0) }}% density</span>
          <span class="congestion-badge" :class="zone.congestionLevel.toLowerCase()">{{ formatCongestion(zone.congestionLevel) }}</span>
        </div>
        <div class="zone-actions">
          <label>Update density:</label>
          <input type="range" min="0" max="1" step="0.05"
            :value="zone.density"
            @change="(e) => updateDensity(zone.id, parseFloat((e.target as HTMLInputElement).value))"
          />
        </div>
      </div>
      <div v-if="zones.length === 0" class="empty-row">No zones created yet</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { gql } from '@apollo/client/core';
import { apolloClient } from '../lib/apollo';

const loading = ref(false);
const zones = ref<any[]>([]);
const showForm = ref(false);
const newZoneName = ref('');

const ZONES_QUERY = gql`query { zones { id name density congestionLevel } }`;
const CREATE_ZONE = gql`mutation($input: CreateZoneInput!) { createZone(input: $input) { id name } }`;
const UPDATE_DENSITY = gql`mutation($id: String!, $density: Float!) { updateDensity(id: $id, density: $density) { id density congestionLevel } }`;

const formatCongestion = (level: string) => {
  const map: Record<string, string> = { 'FAIBLE': 'Low', 'MOYEN': 'Medium', 'ELEVE': 'High' };
  return map[level] || level;
};

async function fetchZones() {
  loading.value = true;
  try {
    const { data } = await apolloClient.query({ query: ZONES_QUERY, fetchPolicy: 'network-only' });
    zones.value = data.zones || [];
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
}

async function createZone() {
  try {
    await apolloClient.mutate({ mutation: CREATE_ZONE, variables: { input: { name: newZoneName.value } } });
    newZoneName.value = '';
    showForm.value = false;
    await fetchZones();
  } catch (e) { console.error(e); }
}

async function updateDensity(id: string, density: number) {
  try {
    await apolloClient.mutate({ mutation: UPDATE_DENSITY, variables: { id, density } });
    await fetchZones();
  } catch (e) { console.error(e); }
}

onMounted(fetchZones);
</script>
