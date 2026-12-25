import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEquipmentContext } from "../context/EquipmentContext";
import { useState } from "react";
import { useEffect } from "react";
import EquipmentForm from "../components/equipment/EquipmentForm";

const EditEqipment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { getEquipment, updateEquipment } = useEquipmentContext();

  const [equipmentData, setEquipmentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipmentDetails = async () => {
      try {
        const equipment = await getEquipment(id);
        setEquipmentData(equipment);
      } catch (error) {
        console.error("failed to fetch the data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEquipmentDetails();
  }, [id]);

  const handleUpdatedEquipment = async (formData) => {
    try {
      await updateEquipment(id, formData, equipmentData.__v);
      navigate("/equipment-list");
    } catch (error) {
      console.error("Equipment updated failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 items-center justify-center min-h-[95vh] bg-gray-50">
        <p className="text-gray-500">loading...</p>
      </div>
    );
  }

  if (!equipmentData) {
    return (
      <div className="flex-1 items-center justify-center min-h-[95vh] bg-gray-50 flex flex-col">
        <p className="text-gray-700 font-medium">Equiment not found</p>
        <button
          onClick={() => navigate("/equipment-list")}
          className="mt-4 text-primary hover:underline"
        >
          Back to Equipment List
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-[95vh] bg-gray-50 p-3 md:p-4">
      <div className="mb-4">
        <p className="text-sm text-gray-500">Edit Equipment</p>
      </div>

      <div className="flex flex-1 w-full items-center justify-center">
        <div className="w-full max-w-[780px] bg-white border border-gray-200 rounded-xl p-4 md:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-medium text-gray-800 text-center">
              Update equipment information.
            </h2>
            <p className="text-sm text-gray-500 mt-1 text-center">
              Modify the equipment details.
            </p>
          </div>

          <EquipmentForm
            initialData={equipmentData}
            onSubmit={handleUpdatedEquipment}
            submitText="update equiment"
          />
        </div>
      </div>
    </div>
  );
};

export default EditEqipment;
