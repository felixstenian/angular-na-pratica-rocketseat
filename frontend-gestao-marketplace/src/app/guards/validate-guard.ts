import { inject } from "@angular/core";
import { CanActivateChildFn, Router } from "@angular/router";
import { UserAuthService, UserService } from "../services";
import { firstValueFrom } from "rxjs";
import { ApplicationRouters } from "../../config";

export const validateGuard: CanActivateChildFn = async (routes, state) => {
  const _userService = inject(UserService)
  const _userAuthService = inject(UserAuthService)
  const _router = inject(Router)

  const TOKEN = _userAuthService.getUserToken()
  if (!TOKEN) return true

  try {
    await firstValueFrom(_userService.validateUser())
    return _router.navigate([ApplicationRouters.PRODUCTS])
  } catch (error) {
    return true
  }
}
