export interface IAuthSuccessResponse {
  message: string,
  user: {
    useId: number,
    email: string,
    iat: number,
    exp: number
  }
}
