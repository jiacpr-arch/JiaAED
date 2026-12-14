// English sibling of the display copy in ./gps.ts (gpsFeatures, dashboardFeatures). Same order, same meaning as the Thai.
// Only what the registered device and PRIMEDIC CLOUD actually do — no vehicle/asset tracking, no "real-time 24h" promises.

export const gpsFeaturesEn: { icon: string; title: string; desc: string }[] = [
  {
    icon: "📍",
    title: "AED location on a map",
    desc: "Shows the unit's coordinates according to the latest data the system has received — suited to multi-branch organisations (not continuous live tracking)",
  },
  {
    icon: "🔋",
    title: "Battery and electrode-pad status",
    desc: "See the battery/pad expiry date of each unit; our team arranges the replacement before it expires",
  },
  {
    icon: "🗂️",
    title: "Every unit in your organisation in one system",
    desc: "Installation points and installation records for every unit, for organisations with AEDs at many locations",
  },
  {
    icon: "🔔",
    title: "Event log and alerts",
    desc: "Records when a unit is switched on and the fault alerts the system supports (cabinet-opening alerts depend on the type of cabinet)",
  },
];

export const dashboardFeaturesEn: string[] = [
  "See the status of units at many locations on one screen (multi-location)",
  "Check battery and electrode-pad status online",
  "Automatic alerts when a component is nearing expiry",
  "See the unit's self-test results according to the data cycle the system receives",
  "Our team contacts the person responsible for the unit when an alert appears",
];
