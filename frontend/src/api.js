import axios from "axios";

const getAuthHeaders = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const login = (data) => axios.post(`/api/auth/login`, data);

export const register = (data) => axios.post(`/api/auth/register`, data);

export const getPatients = (token, params = {}) =>
  axios.get(`/api/patients`, {
    ...getAuthHeaders(token),
    params,
  });

export const getPatient = (token, id) =>
  axios.get(`/api/patients/${id}`, getAuthHeaders(token));

export const getTasks = (token) =>
  axios.get(`/api/tasks`, getAuthHeaders(token));

export const createPatient = (token, data) =>
  axios.post(`/api/patients`, data, getAuthHeaders(token));

export const createTask = (token, data) =>
  axios.post(`/api/tasks`, data, getAuthHeaders(token));

export const updateTaskStatus = (token, taskId, status) =>
  axios.patch(`/api/tasks/${taskId}`, { status }, getAuthHeaders(token));

export const deleteTask = (token, taskId) =>
  axios.delete(`/api/tasks/${taskId}`, getAuthHeaders(token));
