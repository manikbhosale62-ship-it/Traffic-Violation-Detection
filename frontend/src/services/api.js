const API_BASE_URL = "http://127.0.0.1:8000";

export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    return await response.json();
  } catch (error) {
    console.error("Backend connection failed:", error);
    return null;
  }
};

export default API_BASE_URL;