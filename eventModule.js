export function registerEvents(vehicle) {
  document.getElementById('btnStart').addEventListener('click', () => {
    vehicle.start();
  });

  document.getElementById('btnStop').addEventListener('click', () => {
    vehicle.stop();
  });

  document.getElementById('btnRefuel').addEventListener('click', () => {
    vehicle.refuel(10);
  });

  document.getElementById('btnDrive').addEventListener('click', () => {
    vehicle.drive(5);
  });
}