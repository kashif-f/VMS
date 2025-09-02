import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TypingApiService {
  private typingUrl = 'http://localhost:56997/api/Media';
  constructor(private http: HttpClient) { }

    // Typing Data
    addTypingData(typingData) {
      return this.http.post<any>(this.typingUrl + '/addTypingData', typingData);
    }
    updateTypingData(typingData) {
      return this.http.post<any>(this.typingUrl + '/updateTypingData', typingData);
    }
    deleteTypingData(typingData) {
      return this.http.post<any>(this.typingUrl + '/deleteTypingData', typingData);
    }
    getTypingData() {
      return this.http.get<any>(this.typingUrl + '/getTypingData');
    }
    gettypingDataByID(typingData) {
      return this.http.post<any>(this.typingUrl + '/gettypingDataByID', typingData);
    }

     // Typing Category
     addTypingCategory(typingCategory) {
      return this.http.post<any>(this.typingUrl + '/addTypingCategory', typingCategory);
    }
    updateTypingCategory(typingCategory) {
      return this.http.post<any>(this.typingUrl + '/updateTypingCategory', typingCategory);
    }
    deleteTypingCategory(typingCategory) {
      return this.http.post<any>(this.typingUrl + '/deleteTypingCategory', typingCategory);
    }
    getTypingCategory() {
      return this.http.get<any>(this.typingUrl + '/getMedia');
    }
    getTypingCategoryByID(typingCategory) {
      return this.http.post<any>(this.typingUrl + '/getTypingCategoryByID', typingCategory);
    }
}
