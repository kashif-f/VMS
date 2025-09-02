import { Timestamp } from 'rxjs';

export class MediaModel {
  constructor(public courseId?: string,
              public mediaId?: number,
              public mediaType?: number,
              public mediaDuration?: string,
              public mediaWords?: string,
              public mediaText?: string,
              public mediaPath?: string,
              public remarks?: string
              ) {
  }
}
