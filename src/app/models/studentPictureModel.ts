export class StudentPictureModel {
  constructor(public studentId?: string,
              public pictureId?: number,
              public pictureExtension?: string,
              public pictureSize?: string,
              public pictureData?: string,
              public remarks?: string
             ) {
  }
}
