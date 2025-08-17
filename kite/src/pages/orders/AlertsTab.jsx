import React, { useState } from 'react';
import NewAlertModal from './../Alerts/NewAlertModal';

const AlertsTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alerts, setAlerts] = useState([
    {
      name: 'GOLDBEES',
      condition: 'Last price of NSE:GOLDBEES ≥ 93.27',
      status: 'ENABLED',
      type: 'SIMPLE',
      triggered: 'N/A',
      createdOn: '2025-06-26'
    }
  ]);

  const handleCreateAlert = (newAlert) => {
    const formatted = {
      name: newAlert.instrument,
      condition: `${newAlert.condition} of NSE:${newAlert.instrument} ${newAlert.type} ${newAlert.value}`,
      status: 'ENABLED',
      type: newAlert.alertType === 'Only alert' ? 'SIMPLE' : 'ATO',
      triggered: 'N/A',
      createdOn: new Date().toISOString().split('T')[0]
    };
    setAlerts([...alerts, formatted]);
  };

  return (
    <div className="p-6 text-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Alerts ({alerts.length})</h2>
        <div className="flex gap-4">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-sm rounded"
            onClick={() => setIsModalOpen(true)}
          >
            New alert
          </button>
          <input
            type="text"
            placeholder="Search"
            className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none"
          />
        </div>
      </div>

      <table className="min-w-full text-sm text-left border-separate border-spacing-y-2">
        <thead className="text-gray-500">
          <tr>
            <th className="pl-2"><input type="checkbox" /></th>
            <th>Name</th>
            <th>Status</th>
            <th>Type</th>
            <th>Triggered</th>
            <th>Created on</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert, idx) => (
            <tr key={idx} className="bg-white rounded shadow-sm">
              <td className="pl-2"><input type="checkbox" /></td>
              <td>
                <div>
                  <p className="font-medium text-gray-800">{alert.name}</p>
                  <p className="text-xs text-gray-500">{alert.condition}</p>
                </div>
              </td>
              <td>
                <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-xs">
                  {alert.status}
                </span>
              </td>
              <td>
                <span className="bg-purple-100 text-purple-600 px-2 py-0.5 rounded text-xs">
                  {alert.type}
                </span>
              </td>
              <td>{alert.triggered}</td>
              <td>{alert.createdOn}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <NewAlertModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateAlert}
      />
    </div>
  );
};

export default AlertsTab;
