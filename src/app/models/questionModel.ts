export class QuestionModel {
  constructor(public questionText?: string,
              public questionId?: number,
              public courseId?: number,
              public courseName?: string,
              public sectionId?: number,
              public sectionName?: string,
              public difficultyId?: number,
              public difficultyName?: string) {
  }
}
