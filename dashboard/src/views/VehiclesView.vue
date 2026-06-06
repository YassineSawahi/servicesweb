<template>
  <div class="view-container">
    <div class="section-header">
      <h2 class="view-title">Vehicles</h2>
      <button class="btn-primary" @click="showForm = !showForm">+ Add Vehicle</button>
    </div>

    <form v-if="showForm" class="inline-form" @submit.prevent="addVehicle">
      <input v-model="newPlate" placeholder="Registration plate" required />
      <input v-model="newModel" placeholder="Model (optional)" />
      <button type="submit" class="btn-primary">Add</button>
      <button type="button" class="btn-secondary" @click="showForm = false">Cancel</button>
    </form>

    <div v-if="loading" class="loading">Loading...</div>
    <table v-else class="data-table">
      <thead>
        <tr>
          <th>Plate</th>
          <th>Model</th>
          <th>Last Position</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="v in vehicles" :key="v.id">
          <td><strong>{{ v.registrationPlate }}</strong></td>
          <td>{{ v.model || '—' }}</td>
          <td>
            <span v-if="v.positions && v.positions.length">
              {{ v.positions[v.positions.length - 1].lat.toFixed(4) }},
              {{ v.positions[v.positions.length - 1].lng.toFixed(4) }}
            </span>
            <span v-else class="muted">No position yet</span>
          </td>
        </tr>
        <tr v-if="vehicles.length === 0">
          <td colspan="3" class="empty-row">No vehicles registered</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { gql } from '@apollo/client/core';
import { apolloClient } from '../lib/apollo';

const loading = ref(false);
const vehicles = ref<any[]>([]);
const showForm = ref(false);
const newPlate = ref('');
const newModel = ref('');

const VEHICLES_QUERY = gql`query { vehicles { id registrationPlate model positions { lat lng } } }`;
const CREATE_VEHICLE = gql`mutation CreateVehicle($input: CreateVehicleInput!) { createVehicle(input: $input) { id registrationPlate model } }`;

async function fetchVehicles() {
  loading.value = true;
  try {
    const { data } = await apolloClient.query({ query: VEHICLES_QUERY, fetchPolicy: 'network-only' });
    vehicles.value = data.vehicles || [];
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
}

async function addVehicle() {
  try {
    await apolloClient.mutate({
      mutation: CREATE_VEHICLE,
      variables: { input: { registrationPlate: newPlate.value, model: newModel.value || undefined } },
    });
    newPlate.value = '';
    newModel.value = '';
    showForm.value = false;
    await fetchVehicles();
  } catch (e) { console.error(e); }
}

onMounted(fetchVehicles);
</script>
