import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})

export class MediaApiService {
  private mediaUrl = 'http://localhost:56997/api/Media';
  constructor(private http: HttpClient) { }

  // Media
  addMedia(media) {
    return this.http.post<any>(this.mediaUrl + '/addMedia', media);
  }
  updateMedia(media) {
    return this.http.post<any>(this.mediaUrl + '/updateMedia', media);
  }
  deleteMedia(media) {
    return this.http.post<any>(this.mediaUrl + '/deleteMedia', media);
  }
  getMedia() {
    return this.http.get<any>(this.mediaUrl + '/getMedia');
  }
  getMediaByID(media) {
    return this.http.post<any>(this.mediaUrl + '/getMediaByID', media);
  }
}
