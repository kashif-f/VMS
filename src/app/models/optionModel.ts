export class OptionModel {
  constructor(public optionText?: string,
              public optionId?: number,
              public optionVisible?: number,
              public optionCorrect?: number,
              public questionId?: number) {
  }
}
