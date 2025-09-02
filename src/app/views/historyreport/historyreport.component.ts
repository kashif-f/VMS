import { Component, OnInit } from '@angular/core';
import { setTheme } from 'ngx-bootstrap/utils';
import { Select2OptionData } from 'ng2-select2';

@Component({
  selector: 'app-historyreport',
  templateUrl: './historyreport.component.html',
  styleUrls: ['./historyreport.component.css']
})
export class HistoryreportComponent implements OnInit {
  dtOptions: any = {};
  public exampleData: Array<Select2OptionData>;
  select2Options: any = {};
  public searchCnic = '';
  public searchName = '';
  public searchContact = '';
  public searchDateFrom = new Date();
  public searchTimeFrom = new Date();
  public searchDateTo = new Date();
  public searchTimeTo = new Date();
  public cnicMask = [/\d/, /\d/, /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, '-', /\d/];
  public contactMask = ['+', '(', /\d/, /\d/, ')', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/];
  constructor() {
    setTheme('bs3');
  }
  ngOnInit() {
    this.exampleData = [
      {
        id: '1',
        text: 'Any'
      },
      {
        id: 'basic1',
        text: 'Basic 1'
      },
      {
        id: 'basic2',
        disabled: true,
        text: 'Basic 2'
      },
      {
        id: 'basic3',
        text: 'Basic 3'
      },
      {
        id: 'basic4',
        text: 'Basic 4'
      }
    ];
    this.select2Options = {
      width: '100%',
      minimumInputLength: 3,
      selectOnClose: true
    };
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
        'csv',
        'excel',
      ]
    };
  }
  public searchByCNIC(event: Event) {
    const cnic = this.searchCnic.split('-').join('');
    console.log('Input : ' + cnic);
  }
  public searchByDateRange(event: Event) {
    const datefrom = this.searchDateFrom;
    const dateTo = this.searchDateTo;
    const timefrom = this.searchTimeFrom.getHours() + ':' + this.searchTimeFrom.getMinutes() + ':' + this.searchTimeFrom.getSeconds();
    const timeTo = this.searchTimeTo.getHours() + ':' + this.searchTimeTo.getMinutes() + ':' + this.searchTimeTo.getSeconds();
  }

}
