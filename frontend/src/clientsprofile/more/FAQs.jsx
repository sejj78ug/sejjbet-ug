import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

// Icons per section (can be replaced with SVGs or imported components)
const sectionMeta = {
  Wallet: { color: "text-green-700", icon: "💰" },
  Account: { color: "text-blue-700", icon: "👤" },
  Support: { color: "text-red-700", icon: "🛠️" },
  Platform: { color: "text-purple-700", icon: "📱" },
};

const groupedFaqs = {
  Wallet: [
    {
      question: "How do I deposit funds?",
      answer: (
        <>
          To deposit funds, go to the <Link to="/deposit" className="text-blue-600 underline">Deposit</Link> section. Enter the amount you wish to add, confirm the transaction, and your wallet will be credited instantly. Make sure your mobile money account is active and has sufficient balance.
        </>
      ),
    },
    {
      question: "How do I withdraw my balance?",
      answer: (
        <>
          Navigate to the <Link to="/withdraw" className="text-blue-600 underline">Withdraw</Link> page. Enter the amount you'd like to withdraw, confirm the request, and the funds will be sent to your registered mobile money account. Withdrawals are processed instantly unless flagged for review.
        </>
      ),
    },
    {
      question: "Can I cancel a pending withdrawal?",
      answer: (
        <>
          Yes. If your withdrawal is still pending, go to <Link to="/withdrawals" className="text-blue-600 underline">Withdrawals</Link> and click <em>Cancel</em> next to the transaction. Once canceled, the funds will be returned to your wallet immediately.
        </>
      ),
    },
    {
      question: "What is the minimum deposit?",
      answer: (
        <>
          The minimum deposit allowed is <strong>UGX 1,000</strong>. This ensures accessibility while maintaining transaction efficiency.
        </>
      ),
    },
    {
      question: "How do I check my transaction history?",
      answer: (
        <>
          Visit the <Link to="/wallet/history" className="text-blue-600 underline">Wallet History</Link> page to view all your deposits, withdrawals, bonuses, and refunds. Each entry includes timestamps and status indicators.
        </>
      ),
    },
    {
      question: "What networks are supported?",
      answer: (
        <>
          We currently support <strong>MTN</strong> and <strong>Airtel</strong> mobile money. Ensure your number is registered and matches your account profile.
        </>
      ),
    },
  ],
  Account: [
    {
      question: "How do I change my password?",
      answer: (
        <>
          Go to your <Link to="/profile" className="text-blue-600 underline">Profile</Link> and select <em>Change Password</em>. Enter your current password, then your new password twice to confirm. Make sure your new password is strong and secure.
        </>
      ),
    },
    {
      question: "How do I know if my account is verified?",
      answer: (
        <>
          In your <Link to="/profile" className="text-blue-600 underline">Profile</Link>, check the <em>Account Info</em> section. Verified accounts will show a green badge and confirmation timestamp. If not verified, follow the prompts to submit your details.
        </>
      ),
    },
  ],
  Support: [
    {
      question: "How do I contact support?",
      answer: (
        <>
          Use the <Link to="/support" className="text-blue-600 underline">Support Inbox</Link> to send a message. You'll receive an automated reply based on your query type, and a human agent will follow up within 24 hours. Be sure to include clear details for faster resolution.
        </>
      ),
    },
  ],
  Platform: [
    {
      question: "Can I use the platform on mobile?",
      answer: (
        <>
          Absolutely. Our platform is fully responsive and optimized for mobile devices. You can access all features—wallet, betting, support, and account settings—directly from your phone browser without needing an app.
        </>
      ),
    },
  ],
};

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);
  const navigate = useNavigate();

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let questionCounter = 0;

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

      {/* FAQ Section */}
      <section className="max-w-2xl mx-auto mt-20 p-6 bg-white border border-gray-300 rounded-lg shadow-lg flex-grow">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">📘 Frequently Asked Questions</h2>

        {Object.entries(groupedFaqs).map(([section, items]) => {
          const { color, icon } = sectionMeta[section] || {};
          return (
            <div key={section} className="mb-8">
              <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${color}`}>
                <span>{icon}</span>
                <span>{section}</span>
              </h3>
              <div className="space-y-4">
                {items.map((faq) => {
                  const index = questionCounter++;
                  return (
                    <div key={index} className="border border-gray-200 rounded overflow-hidden">
                      <button
                        onClick={() => toggle(index)}
                        className="w-full text-left px-4 py-3 font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition flex justify-between items-center"
                      >
                        <span>{faq.question}</span>
                        <span className="text-gray-500">{openIndex === index ? "−" : "+"}</span>
                      </button>
                      {openIndex === index && (
                        <div className="px-4 py-3 text-sm text-gray-600 bg-white border-t border-gray-200 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 bg-white border-t shadow z-10">
        <Footer />
      </div>
    </div>
  );
}