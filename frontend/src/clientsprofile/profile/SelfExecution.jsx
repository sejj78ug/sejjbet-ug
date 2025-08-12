import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer"; // ✅ Import Footer

export default function SelfExecution() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen relative bg-gray-50">
      {/* Top-left Back Button */}
      <div className="absolute top-4 left-4 z-20">
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition"
        >
          Back
        </button>
      </div>

      {/* Main Section */}
      <section className="max-w-md mx-auto mt-20 p-6 bg-white border border-gray-300 rounded-lg shadow flex-grow">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Self Execution</h2>

        <div className="space-y-6 text-sm text-gray-700">
          <div>
            <h3 className="text-base font-semibold text-red-600 mb-2">SELF-EXCLUSION</h3>
            <p>
              If you’re concerned about your betting activity, you may wish to consider self-exclusion.
              This is where you define a period of up to <strong>3 months</strong> where you won’t be able to access your betPawa account,
              and it’s locked to prevent you from logging in or betting until that time has passed.
            </p>
          </div>

          {/* TODO: Add exclusion period selector, confirmation logic, and backend integration */}
        </div>
      </section>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 bg-white border-t shadow z-10">
        <Footer />
      </div>
    </div>
  );
}