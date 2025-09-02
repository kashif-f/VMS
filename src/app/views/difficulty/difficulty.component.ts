import { QuizApiService } from './../../services/quiz-api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgModel } from '@angular/forms';
import { DifficultyModel } from 'src/app/models/difficultyModel';
import Swal from 'sweetalert2';
import { Ng2SmartTableComponent } from 'ng2-smart-table/lib/ng2-smart-table.component';

@Component({
  selector: 'app-difficulty',
  templateUrl: './difficulty.component.html',
  styleUrls: ['./difficulty.component.css']
})
export class DifficultyComponent implements OnInit {
  @ViewChild('ng2-smart-table', { static: false }) smartTable: Ng2SmartTableComponent;
  @ViewChild('updateName', { static: false }) updateName: NgModel;
  @ViewChild('DifficultyName', { static: false }) DifficultyName: NgModel;
  DifficultyData: DifficultyModel;
  updateData: DifficultyModel;
  DifficultyList: DifficultyModel[];
  deleteData: DifficultyModel;
  settings = {
    columns: {
      difficultyId: {
        title: 'ID',
        filter: false
      },
      difficultyName: {
        title: 'Difficulty Name'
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
    this.DifficultyData = new DifficultyModel('');
    this.updateData = new DifficultyModel('');
    this.deleteData = new DifficultyModel('', 0);
    this.fetchDifficultyList();
  }
  addDifficultyClick(event) {
    this.api.addDifficulty(this.DifficultyData).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          this.fetchDifficultyList();
          this.updateData = new DifficultyModel('', 0);
          this.updateName.reset();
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
    this.fetchDifficultyList();
    this.DifficultyData = new DifficultyModel('', 0);
    this.DifficultyName.reset();
  }
  updateDifficultyClick(event) {
    this.api.updateDifficulty(this.updateData).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          this.fetchDifficultyList();
          this.updateData = new DifficultyModel('', 0);
          this.updateName.reset();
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
  fetchDifficultyList() {
    this.api.getDifficulty().subscribe(
      res => {
        this.DifficultyList = res;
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
  deleteDifficultyClick(event) {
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
        this.api.deleteDifficulty(event.data).subscribe(
          res => {
            this.fetchDifficultyList();
            Swal.fire(
              'Success',
              res,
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
        Swal.fire(
          'Deleted!',
          'Record has been deleted.',
          'success'
        );
      }
    });
  }
  recordSelectedClick(event) {
    this.updateData = event.data;
  }

}
