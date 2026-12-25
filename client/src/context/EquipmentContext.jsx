import { createContext, useContext, useState, useEffect } from "react";
import { createEquipment, deleteEquipmentById, getAllEquipment, getEquipmentById, updateEquipmentById } from "../api/equipmentApi";
import toast from "react-hot-toast";

const EquipmentContext = createContext(null);

export const EquipmentProvider = ({ children }) => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const { data } = await getAllEquipment();
      setEquipment(data.equipment);
      return data.equipment;
    } catch (error) {
      toast.error(error.response?.data?.message || "failed to fetch the data.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const addEquipment = async (formData) => {
    try {
      const { data } = await createEquipment(formData);
      setEquipment((prev) => [data.equipment, ...prev]);
      toast.success(data.message);
      return data.equipment;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "failed to create equipment.",
      );
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getEquipment = async (id) => {
    setLoading(true);
    try {
      const { data } = await getEquipmentById(id);
      return data.equipment;
    } catch (error) {
      toast.error(error.response?.data?.message || "failed to fetch the data.");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateEquipment = async (id, formData, version) => {
    try {
      const { data } = await updateEquipmentById(id, formData, version);

      setEquipment((prev) =>
        prev.map((item) => (item._id === id ? data.equipment : item)),
      );
      toast.success(data.message);
      return data.equipment;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "failed to update the data.",
      );
      throw error;
    }
  };

  const deleteEquipment = async (id, version) => {
    try {
      const { data } = await deleteEquipmentById(id, version);

      setEquipment((prev) => prev.filter((item) => item._id !== id));
      toast.success(data.message);
      return data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "failed to delete the data.",
      );
      throw error;
    }
  };

  return (
    <EquipmentContext.Provider
      value={{
        equipment,
        loading,
        fetchEquipment,
        addEquipment,
        getEquipment,
        updateEquipment,
        deleteEquipment,
      }}
    >
      {children}
    </EquipmentContext.Provider>
  );
};

export const useEquipmentContext = () => {
  return useContext(EquipmentContext);
};
