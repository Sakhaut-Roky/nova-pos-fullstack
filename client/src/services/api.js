import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // এটি আপনার Django সার্ভারের লোকাল URL হবে
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
