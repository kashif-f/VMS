import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  dtOptions: any = {};
  constructor() { }

  ngOnInit() {
    this.dtOptions = {
      // Declare the use of the extension in the dom parameter
      dom: '<"dtbuttons"B><"dtlenght"lf>rtip',
      pagingType: 'simple_numbers',
      scrollX: true,
      autoWidth: false,
      // Configure the buttons
      buttons: [
        'copy',
        'print',
        'excel',
      ]
    };
  }

}
