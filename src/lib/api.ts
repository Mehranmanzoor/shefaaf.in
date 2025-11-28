import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5099',
  
});

export default api;
