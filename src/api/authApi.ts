import type { LoginPayload, LoginResponse, User } from '../types/auth';
import axiosClient from './axiosClient';

const authApi = {
  login(data: LoginPayload): Promise<LoginResponse> {
    return axiosClient.post('api/auth/login', data);
  },

  getProfile(): Promise<User> {
    return axiosClient.get('api/auth/profile');
  },

  logout(): Promise<void> {
    return axiosClient.post('api/auth/logout'); 
  }
};

export default authApi;