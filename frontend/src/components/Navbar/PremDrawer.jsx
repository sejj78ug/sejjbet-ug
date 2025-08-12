export default function PremDrawer({ isOpen, onClose, heroHeight }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Fullscreen Dark Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black bg-opacity-80 z-40"
      />

      {/* Sidebar Drawer anchored below Hero */}
      <aside
        className="fixed left-0 w-[320px] bg-black text-white z-50 border-r border-pawaGreen overflow-y-auto shadow-lg"
        style={{
          top: `${heroHeight}px`,
          height: `calc(100vh - ${heroHeight}px)`
        }}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center px-4 py-4 border-b border-gray-700">
          <h3 className="text-pawaGreen font-semibold text-lg">Premier League</h3>
          <button
            onClick={onClose}
            className="text-lightGray hover:text-white text-lg"
          >
            ✕
          </button>
        </div>

        {/* Content Section */}
        <div className="px-4 py-6 space-y-8 text-sm">
          <div>
            <p className="text-lightGray">Country</p>
            <p className="text-white">England</p>
          </div>
          <div>
            <p className="text-lightGray">League</p>
            <p className="text-white">Premier League</p>
          </div>
          {/* Add any extended content, fixtures, or filters here */}
        </div>
      </aside>
    </>
  );
}