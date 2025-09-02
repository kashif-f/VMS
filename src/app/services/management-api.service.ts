import { UserModel } from 'src/app/models/userModel';
import { StudentModel } from 'src/app/models/studentModel';
import { StudentPictureModel } from 'src/app/models/studentPictureModel';
import { GenderModel } from 'src/app/models/genderModel';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ManagementApiService {

  private managementUrl = 'http://localhost:56997/api/Management';
  constructor(private http: HttpClient) { }

  // Users
  addUser(user) {
    return this.http.post<any>(this.managementUrl + '/addUser', user);
  }
  updateUser(user) {
    return this.http.post<any>(this.managementUrl + '/updateUser', user);
  }
  deleteUser(user) {
    return this.http.post<any>(this.managementUrl + '/deleteUser', user);
  }
  getUsers() {
    return this.http.get<any>(this.managementUrl + '/getUsers');
  }
  getUserDetails(user) {
    return this.http.post<any>(this.managementUrl + '/getUserDetails', user);
  }


    // Students
    addStudent(student) {
      return this.http.post<any>(this.managementUrl + '/addStudent', student);
    }
    updateStudent(student) {
      return this.http.post<any>(this.managementUrl + '/updateStudent', student);
    }
    deleteStudent(student) {
      return this.http.post<any>(this.managementUrl + '/deleteStudent', student);
    }
    getStudents() {
      return this.http.get<any>(this.managementUrl + '/getStudents');
    }
    getStudentDetails(student) {
      return this.http.post<any>(this.managementUrl + '/getStudentDetails', student);
    }

    // Student Pictures
    addStudentPicture(student) {
      return this.http.post<any>(this.managementUrl + '/addStudentPicture', student);
    }
    updateStudentPicture(student) {
      return this.http.post<any>(this.managementUrl + '/updateStudentPicture', student);
    }
    deleteStudentPicture(student) {
      return this.http.post<any>(this.managementUrl + '/deleteStudentPicture', student);
    }
    getPictures() {
      return this.http.get<any>(this.managementUrl + '/getPictures');
    }
    getStudentPicture(student) {
      return this.http.post<any>(this.managementUrl + '/getStudentPicture', student);
    }

    // Gender
    addGender(gender) {
      return this.http.post<any>(this.managementUrl + '/addGender', gender);
    }
    updateGender(gender) {
      return this.http.post<any>(this.managementUrl + '/updateStudentPicture', gender);
    }
    deleteGender(gender) {
      return this.http.post<any>(this.managementUrl + '/deleteStudentPicture', gender);
    }
    getGender() {
      return this.http.get<any>(this.managementUrl + '/getPictures');
    }
    getGenderByID(gender) {
      return this.http.post<any>(this.managementUrl + '/getStudentPicture', gender);
    }
}
