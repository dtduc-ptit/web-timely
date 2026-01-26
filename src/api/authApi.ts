import type { LoginPayload, LoginResponse, User } from "../types/auth";
import axiosClient from "./axiosClient";

const authApi = {
  async login(data: LoginPayload): Promise<LoginResponse> {
    const response = await axiosClient.post("api/auth/login", data);
    return response.data;
  },

  async getProfile(): Promise<User> {
    const response = await axiosClient.get("api/users/me");
    return response.data;
  },

  async logout(): Promise<void> {
    const response = await axiosClient.post("api/auth/logout");
    return response.data;
  },
};

export default authApi;
