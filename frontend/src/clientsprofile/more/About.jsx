export default function About() {
  return (
    <section className="max-w-3xl mx-auto mt-10 p-6 bg-white border border-gray-300 rounded-lg shadow space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">About Sejjbet Ug</h2>

      <p className="text-sm text-gray-700">
        SejjBet Ug is a Ugandan-grade betting platform designed for transparency, operational reliability, and user-first experience.
        We combine local payment flows, modular odds logic, and real-time account management to deliver a platform built for serious bettors.
      </p>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-pawaGreen">Our Mission</h3>
        <p className="text-sm text-gray-700">
          To empower Ugandan users with a secure, fair, and intuitive platform for sports betting and gaming.
          We prioritize responsible engagement, instant feedback, and full control over your account and wallet.
        </p>

        <h3 className="text-lg font-semibold text-pawaGreen">Why Sejjbet Ug?</h3>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li>🔒 Transparent wallet/account separation</li>
          <li>⚡ Instant balance updates and confirmations</li>
          <li>📱 Mobile-first design with local payment integration</li>
          <li>🛠️ Modular odds and admin override logic</li>
          <li>📊 Real-time dashboards and user-specific data</li>
        </ul>
      </div>
    </section>
  );
}