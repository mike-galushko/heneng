import axios from "axios";

const apiClient = axios.create({
  // For local development
  //baseURL: "http://localhost:5254",

  // For productions deployment
  baseURL: "https://heneng.gmike.ru/api",

  params: {},
});

export default apiClient;
