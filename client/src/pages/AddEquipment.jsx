import React from "react";
import { useEquipmentContext } from "../context/EquipmentContext";
import { useNavigate } from "react-router-dom";
import EquipmentForm from "../components/equipment/EquipmentForm";

const AddEquipment = () => {
  const { addEquipment } = useEquipmentContext();
  const navigate = useNavigate();

  const handleAddEquipment = async (formData) => {
    try {
      await addEquipment(formData);
      navigate("/equipment-list");
    } catch (error) {
      console.error("equipment creation failed", error);
    }
  };

  return (
    <div className=" flex flex-col w-full bg-gray-50 min-h-[95vh] p-3 md:p-4">
      <div className="mb-2">
        <p className="text-sm text-gray-500">Add Equipment</p>
      </div>
      <div className="flex flex-1 items-center justify-center w-full">
        <div className="w-full max-w-[780px]  bg-white border border-gray-200 rounded-xl p-2 md:p-2">
          <div className="mb-2 flex-1 ">
            <h2 className="text-lg font-medium text-gray-800 text-center">
              Quipment Information
            </h2>
            <p className="text-sm text-gray-500 mt-1 text-center">
              Enter the details of the equipment
            </p>
          </div>
          <EquipmentForm
            onSubmit={handleAddEquipment}
            submitText="Add Equipment"
          />
        </div>
      </div>
    </div>
  );
};

export default AddEquipment;
