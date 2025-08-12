export default function WalletBar() {
  return (
    <div className="bg-black bg-opacity-70 text-white px-4 py-3 flex items-center justify-between shadow-sm border-b border-pawaGreen">
      {/* Wallet Balance */}
      <div>
        <p className="text-sm text-lightGray">Your Balance</p>
        <p className="text-pawaGreen font-bold text-lg">UGX 12,450</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button className="bg-pawaGreen hover:bg-green-600 text-white px-3 py-1 rounded text-sm">Deposit</button>
        <button className="border border-pawaGreen text-pawaGreen hover:bg-pawaGreen hover:text-white px-3 py-1 rounded text-sm">Withdraw</button>
      </div>

      {/* Transaction History Preview (optional dropdown or icon) */}
      <div className="hidden md:block">
        <p className="text-xs text-lightGray">Last TX: #TX24891 - UGX 5,000</p>
      </div>
    </div>
  );
}