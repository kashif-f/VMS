import { QuizApiService } from './../../services/quiz-api.service';
import { AnswerModel } from './../../models/answerModel';
import { QuestionModel } from './../../models/questionModel';
import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { NgModel } from '@angular/forms';
import Swal from 'sweetalert2';
import { OptionModel } from 'src/app/models/optionModel';
import { CourseModel } from 'src/app/models/courseModel';
import { setTheme } from 'ngx-bootstrap/utils';
import { Subject } from 'rxjs/internal/Subject';
import { BehaviorSubject } from 'rxjs';
import { DifficultyModel } from 'src/app/models/difficultyModel';
import { ThrowStmt } from '@angular/compiler';
import { BsModalRef, BsModalService } from 'ngx-bootstrap';

@Component({
  selector: 'app-question',
  templateUrl: './question.component.html',
  styleUrls: ['./question.component.css']
})
export class QuestionComponent implements OnInit {

  @ViewChild('questionText', { static: false }) questionText: NgModel;
  @ViewChild('answerText', { static: false }) answerText: NgModel;
  @ViewChild('optionText', { static: false }) optionText: NgModel;

  questionData: QuestionModel;
  questionList: QuestionModel[];
  deleteData: QuestionModel;
  optionsList: OptionModel[];
  answerData: AnswerModel;
  OptionData: OptionModel;
  fileData: File = null;
  modalRef: BsModalRef;
  fileName = '';
  fileSize = '';
  fileType = '';
  public difficultySelected: string;
  public courseSelected: string;
  public difficultyList: Subject<any> = new BehaviorSubject([]);
  public courseList: Subject<any> = new BehaviorSubject([]);
  select2Options: any = {};
  settings = {
    columns: {
      questionId: {
        title: 'ID',
        filter: false
      },
      questionText: {
        title: 'Question'
      },
      sectionName: {
        title: 'Section'
      },
      courseName: {
        title: 'Course'
      },
      difficultyName: {
        title: 'Difficulty'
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
  constructor(private api: QuizApiService, private modalService: BsModalService) {
    setTheme('bs3');
  }

  ngOnInit() {
    this.questionData = new QuestionModel('');
    this.deleteData = new QuestionModel('', 0);
    this.optionsList = [];
    this.fetchquestionList();
    this.answerData = new AnswerModel('');
    this.OptionData = new OptionModel('');
    this.fetchDifficulty();
    this.fetchCourses();
    this.select2Options = {
      width: '100%',
      selectOnClose: true
    };

  }
  fetchDifficulty() {

    this.api.getDifficulty().subscribe((res: DifficultyModel[]) => {
      this.difficultySelected = res[0].difficultyId.toString();
      this.difficultyList.next(res.map((difficulty) => {
        return { id: difficulty.difficultyId, text: difficulty.difficultyName };
      }));
    }, err => {
      Swal.fire(
        'Warning',
        err.error,
        'warning'
      );
    });
  }
  fetchCourses() {
    this.api.getCourses().subscribe((res: CourseModel[]) => {
      this.courseSelected = res[0].courseId.toString();
      this.courseList.next(res.map((course) => {
        return { id: course.courseId, text: course.courseName };
      }));
    }, err => {
      Swal.fire(
        'Warning',
        err.error,
        'warning'
      );
    });
  }
  addquestionClick(event) {
    this.questionData.courseId = +this.courseSelected;
    this.questionData.difficultyId = +this.difficultySelected;
    if (this.optionsList.length > 0) {
      console.log(this.questionData.questionId);
      if (this.questionData.questionId > 0) {
        this.updateQuestion(this.questionData);
      } else {
        this.addQuestion(this.questionData);
      }

    } else {
      Swal.fire(
        'Options Missing',
        'Please provide atleast one option',
        'error'
      );
    }
  }
  fetchquestionList() {
    this.questionList = [];
    this.api.getQuestion().subscribe(
      res => {
        this.questionList = res;
      },
      err => {
        Swal.fire(
          'Warning',
          'QuestionList : ' + err.error,
          'warning'
        );
      });
  }
  deletequestionClick(event) {
    this.deleteData.questionId = event.data.questionId;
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
        Swal.fire(
          'Deleted!',
          'Record has been deleted.',
          'success'
        );
      }
    });

  }
  recordSelectedClick(event) {
    this.clearAll();
    this.questionData = event.data;
    this.difficultySelected = this.questionData.difficultyId.toString();
    this.courseSelected = this.questionData.courseId.toString();
    this.answerData.questionId = this.questionData.questionId;
    this.api.getAnswerByQuestion(this.answerData).subscribe(
      res => {
        this.answerData = res;
      },
      err => {
        console.log(err);
      }
    );
    this.api.getOptionByQuestion(this.answerData).subscribe(
      res => {
        this.optionsList = res;
      },
      err => {
        console.log(err);
      }
    );
  }
  removeOptionAdd(option: OptionModel) {
    if (option.optionId > 0) {
      this.api.deleteOption(option).subscribe(
        res => {
          this.optionsList.splice(this.optionsList.indexOf(option), 1);
          console.log(res);
          console.log(this.optionsList);
        },
        err => {
          console.log(err);
        }
      );
    } else {
      this.optionsList.splice(this.optionsList.indexOf(option), 1);
    }

  }
  addOptionNew() {
    if (this.optionsList.length <= 4) {
      this.optionsList.push(new OptionModel(this.OptionData.optionText));
      this.optionText.reset();
    } else {
      Swal.fire({
        type: 'warning',
        text: 'Only 5 options are allowed',
        title: 'Limit Reached'
      });
    }
  }
  difficultyChanged(event) {
    this.difficultySelected = event.value;
  }
  courseChanged(event) {
    this.courseSelected = event.value;
  }
  addQuestion(question) {
    this.api.addQuestion(question).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          const questionId = +response.split(':')[1];
          if (this.answerData.answerText) {
            this.answerData.questionId = questionId;
            this.addAnswer(this.answerData);
          }
          if (this.optionsList.length > 0) {
            this.addOptions(questionId);
          }
        } else {
          Swal.fire({
            title: response,
            text: 'Warning',
            type: 'warning'
          });
        }
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      });
  }
  updateQuestion(question) {
    this.api.updateQuestion(question).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
          if (this.answerData.answerId > 0) {
            this.updateAnswer(this.answerData);
          } else {
            if (this.answerData.answerText != null) {
              this.addAnswer(this.answerData);
              Swal.fire(
                'Update Success',
                'Data updated successfully',
                'info'
              );
              this.clearAll();
            } else {
              this.clearAll();
              Swal.fire(
                'Update Success',
                'Data updated successfully',
                'info'
              );
            }
           }
          } else {
          Swal.fire({
            title: response,
            text: 'Warning',
            type: 'warning'
          });
        }
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      });
  }
  addAnswer(answer) {
    this.api.addAnswer(answer).subscribe(
      res => {
        console.log(res);
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      });
  }
  updateAnswer(answer) {
    this.api.updateAnswer(answer).subscribe(
      res => {
        this.fetchquestionList();
        this.clearAll();
        Swal.fire(
          'Update Success',
          'Data updated successfully',
          'info'
        );
      },
      err => {
        Swal.fire(
          'Warning',
          err.error,
          'warning'
        );
      });
  }
  addOptions(questionId) {
    for (let i = 0; i < this.optionsList.length; i++) {
      const option = this.optionsList[i];
      option.questionId = questionId;
      if ((i + 1) === this.optionsList.length) {
        this.api.addOption(option).subscribe(
          res => {
            const response: string = res;
            if (response.includes('Success')) {
              this.clearAll();
              Swal.fire(
                'Success',
                'Question Added Successfully',
                'success'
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
      } else {
        this.api.addOption(option).subscribe(
          res => {
            console.log(res);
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

    }
  }
  clearAll() {
    this.fetchquestionList();
    this.questionData = new QuestionModel('');
    this.questionText.reset();
    this.answerData = new AnswerModel('', 0, '', 0);
    this.answerText.reset();
    this.optionsList = [];
    this.optionText.reset();
  }
  toggleCorrect(option: OptionModel) {
    if (option.optionCorrect === 1) {
      option.optionCorrect = 0;
    } else {
      option.optionCorrect = 1;
    }
    if (option.optionId > 0) {
      this.api.updateOption(option).subscribe(
        res => {
          console.log(res);
        },
        err => {
          console.log(err);
        }
      );
    }
  }
  toggleVisible(option: OptionModel) {

    if (option.optionVisible === 1) {
      option.optionVisible = 0;
    } else {
      option.optionVisible = 1;
    }
    if (option.optionId > 0) {
      this.api.updateOption(option).subscribe(
        res => {
          console.log(res);
        },
        err => {
          console.log(err);
        }
      );
    }

  }
  uploadBulk(event) {
    const formData = new FormData();
    formData.append('file', this.fileData);
    this.api.uploadBulk(formData).subscribe(
      res => {
        const response: string = res;
        if (response.includes('Success')) {
            Swal.fire(
              'Success',
              'File Uploaded Successfully',
              'success'
            );
        } else {
          Swal.fire(
            'Warning',
            response,
            'warning'
          );
        }
      },
      err => {
        Swal.fire(
          'Error Uploading File',
          err.error,
          'warning'
        );
      }
    );
  }
  fileUpload(fileInput: any) {
    this.fileData =  fileInput.target.files[0] as File;
    this.fileName = this.fileData.name;
    this.fileSize = this.fileData.size.toString();
    this.fileType = this.fileData.type;
  }
  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template);
  }
}
