// Recorded from decide_hvac and the dashboard's zone selection at source commit 1712a05.
export const hvacScenarioRun = {
  capacity: 20, ambientTemp: 25, bodyTemp: 36.8, humidity: 50, pm25: 38, voc: 210,
  rows: [
    { scenario: 'empty', occupancy: 0, co2: 600, ventilationLevel: 22, ventilationNeeded: false, temperatureSetpoint: 25.2, activeZones: 0 },
    { scenario: 'reference', occupancy: 10, co2: 800, ventilationLevel: 50, ventilationNeeded: false, temperatureSetpoint: 24.5, activeZones: 0 },
    { scenario: 'elevatedCO2', occupancy: 10, co2: 1650, ventilationLevel: 63, ventilationNeeded: true, temperatureSetpoint: 24.2, activeZones: 3 },
    { scenario: 'highOccupancy', occupancy: 18, co2: 1650, ventilationLevel: 92, ventilationNeeded: true, temperatureSetpoint: 23.4, activeZones: 4 },
  ],
} as const
