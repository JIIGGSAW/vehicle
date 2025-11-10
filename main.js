import { registerEvents } from './eventModule.js';
import { createVehicle } from './patternModule.js';

document.addEventListener('DOMContentLoaded', () => {
  const vehicle = createVehicle('sedan');

  vehicle.on('update', (data) => {
    document.getElementById('status').textContent = data.isRunning ? 'On' : 'Off';
    document.getElementById('fuel').textContent = data.fuel.toFixed(2);
    document.getElementById('distance').textContent = data.distance;
    document.getElementById('efficiency').textContent = data.efficiency;
  });

  registerEvents(vehicle);
});