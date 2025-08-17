import React, { useState } from 'react';
import sipIcon from '../../assets/sip.png';
import SIPModal from '../../components/SIPModal'; // You’ll create this next

const SIPTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Temporary mock baskets data (replace with data from MongoDB later)
  const mockBaskets = [
    { _id: '1', basketName: 'Tech Stocks' },
    { _id: '2', basketName: 'Banking Stars' }
  ];

  const handleCreateSIP = (data) => {
    console.log('SIP created:', data);
    // TODO: Send data to backend (MongoDB)
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center text-gray-700">
      <img src={sipIcon} alt="SIP Icon" className="w-28 mb-6 opacity-70" />
      <p className="mb-2 text-base">You haven't created any SIPs.</p>
      <button
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        onClick={() => setIsModalOpen(true)}
      >
        Create new SIP
      </button>

      {/* Modal */}
      <SIPModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateSIP}
        baskets={mockBaskets}
      />
    </div>
  );
};

export default SIPTab;
