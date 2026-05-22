import axios from "axios";

const API = "http://localhost:5000";

export const getAnalytics = async () => {
  const response = await axios.get(`${API}/api/analytics`);

  return response.data;
};
