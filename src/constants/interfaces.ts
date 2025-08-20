export interface LoginResponse {
  status: 'success' | 'error';
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      email: string;
      firstName: string;
      lastName: string;
    };
  };
}

export interface ApiResponse {
  status: 'success' | 'error';
  success: boolean;
  message: string;
}

export interface ErrorResponse {
  status: 'success' | 'error';
  success: boolean;
  message: string;
}
