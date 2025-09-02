import { QuizApiService } from './../../services/quiz-api.service';
import { CourseModel } from 'src/app/models/courseModel';
import { Component, OnInit, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent implements OnInit {
  @ViewChild('updateName', {static: false}) updateName: NgModel;
  @ViewChild('courseName', {static: false}) courseName: NgModel;
  courseData: CourseModel;
  updateData: CourseModel;
  courseList: CourseModel[];

  deleteData: CourseModel;
  settings = {
    columns: {
      courseId: {
        title: 'ID',
        filter: false
      },
      courseName: {
        title: 'Course Name'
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
  constructor(private api: QuizApiService) {
  }

  ngOnInit() {
    this.courseData = new CourseModel('');
    this.updateData = new CourseModel('');
    this.deleteData = new CourseModel('', 0);
    this.fetchCourseList();
  }
  addCourseClick() {
    this.api.addCourse(this.courseData)
      .subscribe(
        res => {
          // tslint:disable-next-line: ban-types
          const response: string = res;
          if (response.includes('Success')) {
            this.fetchCourseList();
            Swal.fire({
              title: 'Success',
              text: response,
              type: 'success'
            });
            this.courseData = new CourseModel('', 0);
            this.courseName.reset();
          } else {
            Swal.fire({
              title: response,
              text: 'Warning',
              type: 'warning'
            });
          }
        },
        err => {
          Swal.fire({
            title: err.error,
            text: err.statusText,
            type: 'warning'
          });
        }
      );
  }
  updateCourseClick(event) {
    this.api.updateCourse(this.updateData)
      .subscribe(
        res => {
          const response: string = res;
          if (response.includes('Success')) {
            this.fetchCourseList();
            Swal.fire({
              title: 'Success',
              text: response,
              type: 'success'
            });
            this.updateData = new CourseModel('', 0);
            this.updateName.reset();
          } else {
            Swal.fire({
              title: response,
              text: 'Warning',
              type: 'warning'
            });
          }
        },
        err => {
          Swal.fire({
            title: err.error,
            text: err.statusText,
            type: 'warning'
          });
        }
      );
  }
  fetchCourseList() {
    this.api.getCourses()
      .subscribe(
        res => {
          this.courseList = res;
        },
        err => {
          Swal.fire({
            title: err.error,
            text: err.statusText,
            type: 'warning'
          });
        }
      );
  }
  deleteCourseClick(event) {
    console.log(event);
    this.deleteData.courseId = event.data.courseId;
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
        this.api.deleteCourse(this.deleteData)
          .subscribe(
            res => {
              // tslint:disable-next-line: ban-types
              const response: string = res;
              if (response.includes('Success')) {
                this.fetchCourseList();
                Swal.fire(
                  'Deleted!',
                  'Record has been deleted.',
                  'success'
                );
              } else {
                Swal.fire({
                  title: response,
                  text: 'Warning',
                  type: 'warning'
                });
              }
            },
            err => {
              Swal.fire({
                title: err.error,
                text: err.statusText,
                type: 'warning'
              });
            }
          );
      }
    });

  }
  recordSelectedClick(event) {
      this.updateData = event.data;
  }
}
