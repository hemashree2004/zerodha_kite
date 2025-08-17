import React, { useState } from 'react';
import gttImage from '../../assets/gtt.jpeg';
import GTTModal from '../../components/GTTModal'; // create this file next
import { Link } from 'react-router-dom';

const GTTTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex justify-center items-center h-[70vh] bg-white">
      <div className="text-center">
        <img
          src={gttImage}
          alt="GTT Icon"
          className="mx-auto mb-4 w-50 opacity-90"
        />

        <p className="text-gray-600 text-base mb-2 max-w-md mx-auto">
          You have not created any triggers.{' '}
          <Link to="/help/gtt" className="text-blue-600 hover:underline">
            Learn more
          </Link>{' '}
          about setting automatic stoploss and target orders for your holdings.
        </p>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-1.5 rounded-md text-sm hover:bg-blue-700 transition"
        >
          New GTT
        </button>

        <GTTModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
};

export default GTTTab;
