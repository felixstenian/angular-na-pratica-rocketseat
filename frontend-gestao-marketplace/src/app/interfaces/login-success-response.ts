export interface iLoginSuccessResponse {
  message: string,
  data: {
    token: string,
    user: {
      id: number,
      email: string
    }
  }
}
