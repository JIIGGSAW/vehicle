// Observer Pattern
export class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(data));
    }
  }
}

// Import composition functions at top level (standard static import)
import { calculateRemainingFuel, isFuelSufficient, addDistance } from './compositionModule.js';

// Module + Factory Pattern
export function createVehicle(type = 'sedan') {
  const emitter = new EventEmitter();

  // Private state
  let isRunning = false;
  let fuel = type === 'truck' ? 100 : 50;
  const efficiency = type === 'truck' ? 5 : 10;
  let distance = 0;

  function notify() {
    emitter.emit('update', { isRunning, fuel, distance, efficiency });
  }

  return {
    start() {
      isRunning = true;
      notify();
    },
    stop() {
      isRunning = false;
      notify();
    },
    refuel(amount) {
      fuel += amount;
      notify();
    },
    drive(km) {
      if (!isRunning) {
        alert('⚠️ Start the engine first!');
        return;
      }
      if (!isFuelSufficient(fuel, km, efficiency)) {
        alert('⚠️ Not enough fuel!');
        return;
      }
      fuel = calculateRemainingFuel(fuel, km, efficiency);
      distance = addDistance(distance, km);
      notify();
    },
    on(event, listener) {
      emitter.on(event, listener);
    }
  };
}