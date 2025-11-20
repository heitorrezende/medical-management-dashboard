import axios from "axios";

const API_BASE_URL = "http://localhost:4001";

const getAuthHeaders = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getPatients = (token, params = {}) =>
  axios.get(`${API_BASE_URL}/patients`, {
    ...getAuthHeaders(token),
    params,
  });

export const getTasks = (token) =>
  axios.get(`${API_BASE_URL}/tasks`, getAuthHeaders(token));

export const createPatient = (token, data) =>
  axios.post(`${API_BASE_URL}/patients`, data, getAuthHeaders(token));

export const createTask = (token, data) =>
  axios.post(`${API_BASE_URL}/tasks`, data, getAuthHeaders(token));

export const updateTaskStatus = (token, taskId, status) =>
  axios.patch(
    `${API_BASE_URL}/tasks/${taskId}`,
    { status },
    getAuthHeaders(token)
  );

export const deleteTask = (token, taskId) =>
  axios.delete(`${API_BASE_URL}/tasks/${taskId}`, getAuthHeaders(token));
