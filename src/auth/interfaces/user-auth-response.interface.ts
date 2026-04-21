export interface UserAuth {
  email: string;
  password: string;
}

export interface UserAuthResponse {
  message: string;
  token: string;
  user_email: string;
  success: boolean;
}
