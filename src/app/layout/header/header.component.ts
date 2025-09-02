import { UserModel } from 'src/app/models/userModel';
import { AuthApiService } from './../../services/auth-api.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(public router: Router, private authService: AuthApiService) {
  }
  userData: UserModel;
  ngOnInit() {
    this.userData = new UserModel('',0,'','','');
    this.authService.getUserDetails().subscribe(data => { this.userData = data;  }, error => {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    });
  }
  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

}
