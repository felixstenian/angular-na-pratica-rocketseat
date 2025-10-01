import { environment } from "../environments/environment.development"

const API_URL = environment.apiUrl
export const ENDPOINTS = {
  UserValidate: `${API_URL}/protected`,
  Login: `${API_URL}/users/login`
}
