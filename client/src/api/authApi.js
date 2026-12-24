import axios from "./axios";

export const registerUser = (data) => {
    return axios.post("/v1/user/register", data);
};

export const loginUser = (data) => {
    return axios.post("/v1/user/login", data);
};

export const logoutUser = () => {
    return axios.post("/v1/user/logout");
};

export const getCurrentUser = () => {
    return axios.get("/v1/user/me");
};