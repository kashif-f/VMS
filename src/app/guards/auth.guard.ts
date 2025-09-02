import { AuthApiService } from './../services/auth-api.service';
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate  {
  constructor(private auth:AuthApiService, private router:Router)
  {

  }
  canActivate():boolean{
    if(this.auth.loggedIn())
    {
      return true;
    }
    else
    {
      this.router.navigate(['/login']);
      return false;
    }
  }

}
