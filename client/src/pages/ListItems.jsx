import { useEquipmentContext } from "../context/EquipmentContext";
import { useEffect } from "react";

const ListItems = () => {
  const { equipment, loading, fetchEquipment } = useEquipmentContext();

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

  return (
    <div className="w-full min-h-[95vh] bg-gray-50 p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-800">Equipment List</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor your equipment.</p>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListItems;