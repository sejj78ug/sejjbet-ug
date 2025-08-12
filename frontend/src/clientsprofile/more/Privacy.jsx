export default function Privacy() {
  return (
    <section className="max-w-3xl mx-auto mt-10 p-6 bg-white border border-gray-300 rounded-lg shadow space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Privacy Policy</h2>

      <p className="text-sm text-gray-700">
        Sejjbet Ug is committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal data.
      </p>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-pawaGreen">1. Data Collection</h3>
        <p className="text-sm text-gray-700">
          We collect only essential data required to operate your account, process transactions, and ensure platform security.
          This includes mobile number, district, wallet ID, and betting history.
        </p>

        <h3 className="text-lg font-semibold text-pawaGreen">2. Data Usage</h3>
        <p className="text-sm text-gray-700">
          Your data is used strictly for account management, bet processing, and customer support.
          We do not sell or share your information with third parties.
        </p>

        <h3 className="text-lg font-semibold text-pawaGreen">3. Security Measures</h3>
        <p className="text-sm text-gray-700">
          All data is stored securely and encrypted where applicable. Access is restricted to authorized personnel only.
        </p>

        <h3 className="text-lg font-semibold text-pawaGreen">4. User Control</h3>
        <p className="text-sm text-gray-700">
          You may request account deletion or data export at any time. Contact support to initiate privacy-related actions.
        </p>
      </div>
    </section>
  );
}