import axios from "axios";

const API_URL = "http://localhost:5236/api/auth";

export interface LoginResponse {
  token: string;
  email: string;
  role: string;
}

export const login = async (email: string, password: string) => {
  const response = await axios.post<LoginResponse>(`${API_URL}/login`, {
    email,
    password,
  });
  return response.data;
};

export const register = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/register`, {
    email,
    password,
  });
  return response.data;
};
