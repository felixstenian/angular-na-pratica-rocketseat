import { Injectable } from '@angular/core';

const KEY_TOKEN = 'auth-token'

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  getUserToken() {
    return localStorage.getItem(KEY_TOKEN) || ''
  }

  setUserToken(token: string) {
    localStorage.setItem(KEY_TOKEN, token)
  }
}
