import { ManagementApiService } from './../../services/management-api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Ng2SmartTableComponent } from 'ng2-smart-table/lib/ng2-smart-table.component';
import { NgModel } from '@angular/forms';
import Swal from 'sweetalert2';
import { UserModel } from 'src/app/models/userModel';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  @ViewChild('ng2-smart-table', {static: false}) smartTable: Ng2SmartTableComponent;
  @ViewChild('updatename', {static: false}) updateName: NgModel;
  @ViewChild('updatepassword', {static: false}) updatePassword: NgModel;
  @ViewChild('updateusername', {static: false}) updateUsername: NgModel;
  @ViewChild('name', {static: false}) name: NgModel;
  @ViewChild('username', {static: false}) userName: NgModel;
  @ViewChild('password', {static: false}) password: NgModel;
  usersData: UserModel;
  updateData: UserModel;
  usersList: UserModel[];
  deleteData: UserModel;
  settings = {
    columns: {
      usersId: {
        title: 'ID',
        filter: false
      },
      username: {
        title: 'Username'
      }
      ,
      password: {
        title: 'Password'
      }
      ,
      name: {
        title: 'Name'
      }
      ,
      designation: {
        title: 'Designation'
      }
    },
    attr: {
      class: 'table table-bordered table-hover table-responsive datatable'
    },
    actions: {
      add: false,
      edit: false,
      delete: true
    },
    delete: {
      confirmDelete: true
    },
    mode: 'inline',
    pager: {
      display: true,
      perPage: 10
    },
    defaultStyle: false
  };
  constructor(private api: ManagementApiService) {
  }

  ngOnInit() {
    this.usersData = new UserModel('', 0, '', '', '');
    this.updateData = new UserModel('', 0, '', '', '');
    this.deleteData = new UserModel('', 0, '', '', '');
    this.fetchusersList();
  }
  addusersClick(event) {
    this.usersData.role = 1;
    this.api.addUser(this.usersData).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          this.fetchusersList();
          this.usersData = new UserModel('', 0, '', '', '');
          this.name.reset();
          this.userName.reset();
          this.password.reset();
          Swal.fire(
            'Success',
            response,
            'success'
          );
        } else {
          Swal.fire(
            'Warning',
            res,
            'warning'
          );
        }
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      }
    );

  }
  updateusersClick(event) {
    this.updateData.role = 1;
    this.api.updateUser(this.updateData).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          this.fetchusersList();
          this.usersData = new UserModel('', 0, '', '', '',0);
          this.updateName.reset();
          this.updatePassword.reset();
          this.updateUsername.reset();
          Swal.fire(
            'Success',
            response,
            'success'
          );
        } else {
          Swal.fire(
            'Warning',
            res,
            'warning'
          );
        }
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      }
    );
  }
  fetchusersList() {
    this.api.getUsers().subscribe(
      res => {
        this.usersList = res;
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      }
    );
  }
  deleteusersClick(event) {
    Swal.fire({
      title: 'Delete Record',
      text: 'Are you sure you want to delete this?',
      type: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.value) {
        this.api.deleteUser(event.data).subscribe(
          res => {
            Swal.fire(
              'Deleted!',
              'Record has been deleted.',
              'success'
            );
          },
          err => {
            Swal.fire(
              'Warning',
              err.error,
              'warning'
            );
          }
        );

      }
    });
  }
  recordSelectedClick(event) {
      this.updateData = event.data;
  }

}
