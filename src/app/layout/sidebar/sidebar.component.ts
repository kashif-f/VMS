import { Component, OnInit } from '@angular/core';
import { AuthApiService } from 'src/app/services/auth-api.service';
import { UserModel } from 'src/app/models/userModel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  userData: UserModel;
  constructor(public router: Router, private authService: AuthApiService) { }

  ngOnInit() {
    this.userData = new UserModel('', 0, '', '', '');
    this.authService.getUserDetails().subscribe(data => { this.userData = data; }, error => {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    });
  }

}
