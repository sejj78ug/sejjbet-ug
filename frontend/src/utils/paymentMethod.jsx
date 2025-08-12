export function detectPaymentMethod(mobile) {
  const prefix = mobile?.slice(0, 4);

  const mtnPrefixes = [
    "0770", "0771", "0772", "0773", "0774", "0775", "0776", "0777", "0778", "0779",
    "0780", "0781", "0782", "0783", "0784", "0785", "0786", "0787", "0788", "0789"
  ];

  const airtelPrefixes = [
    "0701", "0702", "0704", "0705", "0706", "0707", "0708", "0709",
    "0750", "0751", "0752", "0753", "0754", "0755", "0756", "0757", "0758", "0759"
  ];

  if (mtnPrefixes.includes(prefix)) return "MTN Mobile Money";
  if (airtelPrefixes.includes(prefix)) return "Airtel Money";

  return "Unknown";
}