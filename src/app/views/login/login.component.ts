import { AuthApiService } from './../../services/auth-api.service';
import { Component, OnInit } from '@angular/core';
import { UserModel } from 'src/app/models/userModel';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  userData: UserModel;
  constructor(private auth: AuthApiService, public router: Router) { }

  ngOnInit() {
    document.body.classList.add('bg-img');
    this.userData = new UserModel('', 0, '', '', '');
  }

  loginClick() {
    console.log(this.userData);
    this.auth.userLogin(this.userData)
      .subscribe(
        res => { console.log(res); localStorage.setItem('token', res); this.router.navigate(['/admin']); },
        err => {
          console.log(err);
          Swal.fire({
            title: err.error,
            text: err.statusText,
            type: 'warning'
          });
        }
      );
  }
}
