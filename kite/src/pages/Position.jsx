import React, { useState, useContext } from 'react';
import positions from '../assets/positions.svg';
import GTTModal from '../components/GTTModal';
import { userContext } from '../context/userContext'; // ✅ Adjust if your context path is different

const Positions = () => {
  const [isGTTModalOpen, setIsGTTModalOpen] = useState(false);
  const { showBuyModal, showDepth, showChartModal } = useContext(userContext); // ✅ optional if not used

  return (
    <div className="flex flex-col items-center justify-center h-[85vh] text-center">
      {/* SVG Icon */}
      <img src={positions} alt="No Positions" className="w-20 h-20 mb-4 opacity-50" />

      {/* Message */}
      <p className="text-gray-500 text-lg mb-4">You don't have any positions yet</p>

      {/* Get started button */}
      <button
        onClick={() => setIsGTTModalOpen(true)}
        className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition"
      >
        Get started
      </button>

      {/* Analytics link */}
      <button className="text-blue-600 text-sm hover:underline flex items-center space-x-1 mt-2">
        <div className="w-3 h-3 rounded-full border-4 border-blue-600"></div>
        <span>Analytics</span>
      </button>

      {/* GTT Modal */}
      {isGTTModalOpen && (
        <GTTModal isOpen={isGTTModalOpen} onClose={() => setIsGTTModalOpen(false)} />
      )}
    </div>
  );
};

export default Positions;
