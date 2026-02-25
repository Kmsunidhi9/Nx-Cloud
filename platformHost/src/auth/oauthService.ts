import { generateToken } from "./tokenServices";

export interface LoginResponse {
  success: boolean;
  token?: string;
  message?: string;
}

export const loginWithOAuth = async (
  username: string,
  password: string
): Promise<LoginResponse> => {
  return new Promise<LoginResponse>((resolve) => {
    setTimeout(() => {
      if (username === "admin" && password === "admin123") {
        resolve({
          success: true,
          token: generateToken({ name: "Sunidhi", role: "admin" }),
        });
      } else if (username === "user" && password === "user123") {
        resolve({
          success: true,
          token: generateToken({ name: "Sunidhi", role: "user" }),
        });
      } else {
        resolve({
          success: false,
          message: "Incorrect credentials",
        });
      }
    }, 800);
  });
};