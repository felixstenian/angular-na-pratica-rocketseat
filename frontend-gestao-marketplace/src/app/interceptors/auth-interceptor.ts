import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { UserAuthService } from "../services";

/**
 *
 * @param req
 * @param next
 * @returns
 * Get the request > to clone the request and add a header > return the new request
 */
export const authInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const _userAuthService = inject(UserAuthService)

  const hasToken = _userAuthService.getUserToken();
  if (hasToken) {
    const newReq = req.clone({
      headers: req.headers.append('Authorization', `Bearer ${hasToken}`)
    })

    return next(newReq);
  }
  return next(req);
};
