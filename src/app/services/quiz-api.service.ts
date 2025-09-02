import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QuizApiService {
  private quizUrl = 'http://localhost:56997/api/Quiz';
  constructor(private http: HttpClient) { }

  // Courses
  addCourse(course) {
    return this.http.post<any>(this.quizUrl + '/addCourse', course);
  }
  updateCourse(course) {
    return this.http.post<any>(this.quizUrl + '/updateCourse', course);
  }
  deleteCourse(course) {
    return this.http.post<any>(this.quizUrl + '/deleteCourse', course);
  }
  getCourses() {
    return this.http.get<any>(this.quizUrl + '/getCourses');
  }
  getCourseDetails(course) {
    return this.http.post<any>(this.quizUrl + '/getCourses', course);
  }

  // Question
  addQuestion(question) {
    return this.http.post<any>(this.quizUrl + '/addQuestion', question);
  }
  updateQuestion(question) {
    return this.http.post<any>(this.quizUrl + '/updateQuestion', question);
  }
  deleteQuestion(question) {
    return this.http.post<any>(this.quizUrl + '/deleteQuestion', question);
  }
  getQuestion() {
    return this.http.get<any>(this.quizUrl + '/getQuestions');
  }
  getQuestionDetails(question) {
    return this.http.post<any>(this.quizUrl + '/getQuestionDetails', question);
  }

   // Section
   addSection(section) {
    return this.http.post<any>(this.quizUrl + '/addSection', section);
  }
  updateSection(section) {
    return this.http.post<any>(this.quizUrl + '/updateSection', section);
  }
  deleteSection(section) {
    return this.http.post<any>(this.quizUrl + '/deleteSection', section);
  }
  getSection() {
    return this.http.get<any>(this.quizUrl + '/getSections');
  }
  getSectionById(section) {
    return this.http.post<any>(this.quizUrl + '/getSectionById', section);
  }
  getSectionByCourse(section) {
    return this.http.post<any>(this.quizUrl + '/getSectionByCourse', section);
  }

  // Answers
  addAnswer(answer) {
    return this.http.post<any>(this.quizUrl + '/addAnswer', answer);
  }
  updateAnswer(answer) {
    return this.http.post<any>(this.quizUrl + '/updateAnswer', answer);
  }
  deleteAnswer(answer) {
    return this.http.post<any>(this.quizUrl + '/deleteAnswer', answer);
  }
  getAnswer() {
    return this.http.get<any>(this.quizUrl + '/getAnswers');
  }
  getAnswerDetails(answer) {
    return this.http.post<any>(this.quizUrl + '/getAnswerDetails', answer);
  }
  getAnswerByQuestion(answer) {
    return this.http.post<any>(this.quizUrl + '/getAnswerByQuestion', answer);
  }
  // Options
  addOption(option) {
    return this.http.post<any>(this.quizUrl + '/addOption', option);
  }
  updateOption(option) {
    return this.http.post<any>(this.quizUrl + '/updateOption', option);
  }
  deleteOption(option) {
    return this.http.post<any>(this.quizUrl + '/deleteOption', option);
  }
  getOption() {
    return this.http.get<any>(this.quizUrl + '/getOptions');
  }
  getOptionDetails(option) {
    return this.http.get<any>(this.quizUrl + '/getOptionDetails', option);
  }
  getOptionByQuestion(option) {
    return this.http.post<any>(this.quizUrl + '/getOptionByQuestion', option);
  }
  // Difficulty
  addDifficulty(difficulty) {
    return this.http.post<any>(this.quizUrl + '/addDifficulty', difficulty);
  }
  updateDifficulty(difficulty) {
    return this.http.post<any>(this.quizUrl + '/updateDifficulty', difficulty);
  }
  deleteDifficulty(difficulty) {
    return this.http.post<any>(this.quizUrl + '/deleteDifficulty', difficulty);
  }
  getDifficulty() {
    return this.http.get<any>(this.quizUrl + '/getDifficulty');
  }
  getDifficultyDetails(difficulty) {
    return this.http.post<any>(this.quizUrl + '/getDifficultyDetails', difficulty);
  }
  // Bulk Upload
  uploadBulk(formData) {
    return this.http.post<any>(this.quizUrl + '/addQuestionThroughFile', formData);
  }
}
