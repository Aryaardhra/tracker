import axios from "./axios";

export const createEquipment = (data) => {
    return axios.post("/v1/equipment", data);
};

export const getAllEquipment = (data) => {
    return axios.get("/v1/equipment", data);
};

export const getEquipmentById = (id) => {
    return axios.get(`/v1/equipment/${id}`);
};

export const updateEquipmentById = (id, data, version) => {
    return axios.patch(`/v1/equipment/update/${id}`, data,
        {
        headers:{
            "If-Match" : `"${version}"`
        },
    });
};

export const deleteEquipmentById = (id, version) => {
    return axios.delete(`/v1/equipment/delete/${id}`,
        {
        headers:{
            "If-Match" : `"${version}"`
        },
    });
};