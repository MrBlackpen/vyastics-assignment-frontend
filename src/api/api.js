import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const createRecord = (record) => API.post('/records', record);

export const getRecords = () => API.get('/records');

export const getRecordById = (id) => API.get(`/records/${id}`);

export const updateRecord = (id, updatedRecord) => API.put(`/records/${id}`, updatedRecord);

export const deleteRecord = (id) => API.delete(`/records/${id}`);

