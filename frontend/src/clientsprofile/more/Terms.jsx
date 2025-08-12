import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer"; // ✅ Correct path

const faqs = [
  {
    question: "How do I deposit funds?",
    answer: "Go to the Deposit section, enter the amount, confirm, and your wallet will be credited instantly.",
  },
  {
    question: "How do I withdraw my balance?",
    answer: "Navigate to Withdraw, enter the amount, confirm, and funds will be sent to your mobile money account.",
  },
  {
    question: "What networks are supported?",
    answer: "Currently we support MTN and Airtel mobile money.",
  },
  {
    question: "How do I change my password?",
    answer: "Go to Profile → Change Password, enter your current and new password, and confirm.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);
  const navigate = useNavigate();

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Top-left Back Button */}
      <div className="max-w-2xl mx-auto mt-6 px-6">
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
        >
          ← Back
        </button>
      </div>

      {/* FAQ Section */}
      <section className="max-w-2xl mx-auto mt-4 p-6 bg-white border border-gray-300 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded">
              <button
                onClick={() => toggle(index)}
                className="w-full text-left px-4 py-3 font-medium text-gray-700 bg-gray-100 hover:bg-gray-200"
              >
                {faq.question}
              </button>
              {openIndex === index && (
                <div className="px-4 py-3 text-sm text-gray-600 bg-white border-t border-gray-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}