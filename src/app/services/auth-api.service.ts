import { UserModel } from 'src/app/models/userModel';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  private authUrl = 'http://localhost:56997/api/Authentication';
  constructor(private http: HttpClient) { }
  userLogin(user) {
    return this.http.post<any>(this.authUrl + '/userLogin', user);
  }
  getUserDetails() {
    return this.http.get<any>(this.authUrl + '/getUserDetails');
  }
  getUserDetailsByUsername(user) {
    return this.http.get<any>(this.authUrl + '/getUserDetailsByUsername', user);
  }

  loggedIn() {
    return !!localStorage.getItem('token');
  }
  getToken() {
    return localStorage.getItem('token');
  }
}
