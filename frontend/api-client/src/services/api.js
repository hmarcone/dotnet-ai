import axios from "axios";


const api = axios.create({
    baseURL: 'http://localhost:8080/ai'
    //baseURL: 'http://localhost:7062/ai'
});

export default api;