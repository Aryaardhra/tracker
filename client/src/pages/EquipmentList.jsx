import React from 'react'
import { useEquipmentContext } from '../context/EquipmentContext'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const EquipmentList = () => {
  const { equipment, loading, fetchEquipment, deleteEquipment } =
    useEquipmentContext();

  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEquipment();
  }, []);

  const statusStyle = (status) => {
    switch (status) {
      case "In use":
        return "bg-blue-100 text-blue-700";
      case "Available":
        return "bg-green-100 text-green-700";
      case "Maintenance":
        return "bg-red-100 text-red-700";
    }
  };

  const handleDeleteEquipment = async () => {
    if (!selectedEquipment || deleting) return;
    setDeleting(true);
    try {
      await deleteEquipment(selectedEquipment._id, selectedEquipment.__v);
      setSelectedEquipment(null);
    } catch (error) {
      console.error("Equipment deletion failed:", error);
    } finally {
      setDeleting(false);
    }
  };
  return (
    <div className="w-full min-h-[95vh] bg-gray-50 p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-800">Equipment List</h1>
        <p className="text-sm text-gray-500 mt-1">
          manage and monitor your equipment.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading equipment...
          </div>
        ) : equipment.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-700 font-medium">No equipment found</p>
            <p className="text-gray-500 text-sm mt-1">
              Add equipment to see it.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-medium">Equipment Name</th>
                  <th className="px-5 py-4 font-medium">Types</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Last Updated</th>
                  <th className="px-5 py-4 font-medium text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {equipment.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {item.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600">{item.type}</td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/equipment/${item._id}`)}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedEquipment(item)}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/*confirmation dialog*/}

      {selectedEquipment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-gray-800">
              Delete Equipment
            </h2>

            <p className="text-sm text-gray-600 mt-3">
              Are you sure you want to delete?
              <span className="font-semibold text-gray-800">
                {selectedEquipment.name}
              </span>
            </p>

            <div className="flex justify-end mt-6 gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setSelectedEquipment(null)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteEquipment}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EquipmentList;