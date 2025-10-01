import { inject } from "@angular/core";
import { CanActivateChildFn, Router } from "@angular/router";
import { UserAuthService, UserService } from "../services";
import { firstValueFrom } from "rxjs";
import { ApplicationRouters } from "../../config";

export const authGuard: CanActivateChildFn = async (route, state) => {
  const _userService = inject(UserService)
  const _userAuthService = inject(UserAuthService)
  const _router = inject(Router)

  // If user doesn't have token in localStorage
  const TOKEN = _userAuthService.getUserToken()
  if (!TOKEN) return _router.navigate([ApplicationRouters.LOGIN])

  try {
    // Try validating the token on the server
    await firstValueFrom(_userService.validateUser())

    // If the token is valid and the your route isn't the '/login', to allow the desired route
    return true
  } catch (error) {
    return _router.navigate([ApplicationRouters.LOGIN])
  }
};
