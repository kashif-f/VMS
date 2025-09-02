export class QuestionWithFileModel {
  constructor(public questionText?: string,
              public questionId?: number,
              public optionA?: string,
              public optionB?: string,
              public optionC?: string,
              public optionD?: string,
              public difficulty?: string,
              public section?: string,
              public correctOption?: string
             ) {
  }
}
