import {
  LoginResponse,
} from '@/constants/interfaces';
import axios from 'axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

export const Apis = {
  verifyUser: async (token: string) => {
    const response = await api.post(
      '/user/verify',
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post('/user/login', {
      email,
      password,
    });
    return response.data;
  },
  register: async (
    fullName: string,
    email: string,
    password: string
  ): Promise<LoginResponse> => {
    const response = await api.post('/user/register', {
      fullName,
      email,
      password,
    });
    return response.data;
  },


};

export default Apis;
