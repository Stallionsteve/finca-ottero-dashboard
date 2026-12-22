// Finca Ottero — the one file that matches the app to the Home Assistant installation.
// Everything else (lights, rooms, cameras, Sonos, climate) is discovered automatically.
// Edit this file in Home Assistant's File editor: /config/www/finca-ottero/config.js
window.FINCA_CONFIG = {
  // Leave empty when the app is served by Home Assistant itself (/local/finca-ottero/).
  hassUrl: "",

  // Anything whose name or entity id matches one of these never appears in the app.
  // The guest-bedroom air conditioner stays independent for guests.
  // Victron and Ring control switches are never shown either: they change inverter or security behaviour.
  hide: [/guest/i, /^venus /i, /multiplus/i, /hub4/i, /motion detection$/i, /^light\.living_room_living_room_[2-5]$/],   // 11 Dec: + old entries of the 4 re-paired ceiling bulbs (now _7.._10)

  // Named devices, found by their Home Assistant name. Set `entity` to pin an exact entity id.
  devices: {
    gate:       { name: "Main Gate",      match: [/main gate/i, /front gate/i], domains: ["switch", "button", "script", "cover", "lock"], entity: "" },
    pump:       { name: "Pool Pump",      match: [/pool pump/i],                domains: ["switch"], entity: "" },
    poolLights: { name: "Pool Lights",    match: [/pool light/i],               domains: ["switch", "light"], entity: "" },
    jacuzzi:    { name: "Jacuzzi Heater", match: [/jacuzzi/i],                  domains: ["switch", "climate", "water_heater"], entity: "" },
    fire:       { name: "Fireplace",      match: [/^fire\b/i, /fireplace/i],     domains: ["switch", "light"], entity: "" },
    poolHouse:  { name: "Pool House",     match: [/pool house/i],               domains: ["light", "switch"], entity: "" },
    moisture:   { name: "Moist Detector", match: [/moist/i],                    domains: ["sensor"], deviceClass: "humidity", entity: "" },
    gateCamera: { name: "Main Gate Doorbell", match: [/main gate/i, /gate/i],   domains: ["camera"], entity: "" }
  },

  // eWeLink switches that are really lights, shown on the Lighting page.
  // 22 Dec (owner): the Tapo disco spinner plug in the games room
  lightingSwitches: [/bathroom light/i, /bedroom light/i, /^fire\b/i, /fireplace/i, /disco spinner/i],

  // 11 Dec (owner): the six Govee ceiling spotlights in the living room get their own card, switch and Home button,
  // separate from the Hue TV lights. Listed by position, facing the TV: front row (TV side) left to right, then back row.
  // 12 Dec (owner): tapping these rooms on comes on warm white at these levels
  onLevel: { "Kitchen": 25, "Living Room": 16, "Living room ceiling": 20 },   // 22 Dec (owner): ceiling 20%
  ceiling: {
    name: "Living room ceiling", room: "Living Room", theme: "living_room_ceiling",
    lights: [
      // 22 Dec: positions re-checked by Steve with colours after front left and back right were re-paired
      ["light.living_room_living_room_front_left", "Front left"], ["light.living_room_living_room_6", "Front middle"], ["light.living_room_living_room_7", "Front right"],
      ["light.living_room_living_room_1", "Back left"], ["light.living_room_living_room_9", "Back middle"], ["light.living_room_living_room_back_right", "Back right"]
    ]
  },

  // Schedules kept in eWeLink (display only — Home Assistant cannot see them). Minutes after midnight.
  schedules: {
    pump: [[630, 930], [990, 1125]],
    poolLights: [[1140, 1440]]
  },

  // Victron readings, via the template layer in homeassistant/packages/finca_ottero.yaml.
  // Watts: grid + = importing, − = exporting; battery + = charging, − = discharging.
  energy: {
    soc: "sensor.finca_battery_soc",
    pv: "sensor.finca_solar_power",
    grid: "sensor.finca_grid_power",
    battery: "sensor.finca_battery_power",
    acLoads: "sensor.finca_ac_loads",
    essential: "sensor.finca_essential_loads",
    inverter: "sensor.finca_inverter_state",
    pvToday: "sensor.finca_solar_energy_today"
  },

  // The two air conditioners controlled through Alexa (Alexa Media Player integration).
  // `echo` is the Echo that receives the command. Alexa does not report their state back.
  alexaAC: [
    { id: "living", name: "Living Room", alexaName: "living room air con", power: "sensor.venus_ac_loads_on_l1" },
    { id: "master", name: "Master Bedroom", alexaName: "master bedroom air con", power: "sensor.venus_ac_loads_on_l2" }
  ],

  // Automatic air con on spare power (Home Assistant automation; the app shows a switch for it).
  climateAuto: {
    automation: "automation.finca_climate_air_con_on_spare_power",
    powerAvailable: "binary_sensor.finca_climate_power_available",
    mode: "sensor.finca_climate_mode",
    flags: { living: "switch.finca_auto_air_con_living_room", master: "switch.finca_auto_air_con_master_bedroom" }
  },

  jarvis: {
    pipelineName: /jarvis/i,   // which Assist pipeline to talk to
    sayScript: "script.finca_jarvis_say",
    suggestions: [
      "How much battery have we got?",
      "How much solar are we generating?",
      "Are we drawing electricity from the grid?",
      "Give me the house energy report",
      "Turn the terrace lights on"
    ]
  }
};
