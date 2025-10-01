import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { UserAuthService, UserService } from '../../services';
import { Router } from '@angular/router';
import { ApplicationRouters } from '../../../config';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginErrorMessage = ''

  userForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.min(8)
    ])
  })

  private readonly _userService = inject(UserService)
  private readonly _userAuthService = inject(UserAuthService)
  private readonly _router = inject(Router)

  login() {
    if (this.userForm.invalid) return

    this._userService.login(
      this.userForm.get('email')?.value as string,
      this.userForm.get('password')?.value as string
    ).subscribe({
      next: (response) => {
        this.loginErrorMessage = ''

        this._userAuthService.setUserToken(response.data.token)
        // redirect to products page
        this._router.navigate([ApplicationRouters.PRODUCTS])

      }, // if success
      error: ({ error }) => {
        this.loginErrorMessage = error.message
      } // if error
    })
  }
}
