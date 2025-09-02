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
  selector: 'app-options',
  templateUrl: './options.component.html',
  styleUrls: ['./options.component.css']
})
export class OptionsComponent implements OnInit {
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
  constructor(private api: QuizApiService, private modalService: BsModalService) {setTheme('bs3'); }

  ngOnInit() {
    this.questionData = new QuestionModel('');
    this.deleteData = new QuestionModel('', 0);
    this.optionsList = [];
   // this.fetchquestionList();
    this.answerData = new AnswerModel('');
    this.OptionData = new OptionModel('');
   // this.fetchDifficulty();
   // this.fetchCourses();
    this.select2Options = {
      width: '100%',
      selectOnClose: true
    };

  }

}
