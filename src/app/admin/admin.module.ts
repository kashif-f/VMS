import { ManagementApiService } from './../services/management-api.service';
import { UsersComponent } from './../views/users/users.component';
import { CourseComponent } from './../views/course/course.component';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { DataTablesModule } from 'angular-datatables';
import { AdminRoutingModule } from './admin-routing.module';
import { HeaderComponent } from '.././layout/header/header.component';
import { FooterComponent } from '.././layout/footer/footer.component';
import { SidebarComponent } from '.././layout/sidebar/sidebar.component';
import { DashboardComponent } from '.././views/dashboard/dashboard.component';
import { HistoryreportComponent } from '.././views/historyreport/historyreport.component';
import { TextMaskModule } from 'angular2-text-mask';
import { FormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap';
import { TimepickerModule } from 'ngx-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { Select2Module } from 'ng2-select2';
import { DefaultLayoutComponent } from '.././layout/default-layout/default-layout.component';
import { QuizApiService } from '../services/quiz-api.service';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { AuthApiService } from '../services/auth-api.service';
import { AuthGuard } from '../guards/auth.guard';
import { TokenInterceptorService } from '../services/token-interceptor.service';
import { QuestionComponent } from '../views/question/question.component';
import { DifficultyComponent } from '../views/difficulty/difficulty.component';
import { SectionComponent } from '../views/section/section.component';
import { OptionsComponent } from '../views/options/options.component';


@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    DashboardComponent,
    HistoryreportComponent,
    DefaultLayoutComponent,
    CourseComponent,
    QuestionComponent,
    DifficultyComponent,
    UsersComponent,
    SectionComponent,
    OptionsComponent,
  ],
  imports: [
    AdminRoutingModule,
    DataTablesModule,
    TextMaskModule,
    HttpClientModule,
    FormsModule,
    BsDatepickerModule.forRoot(),
    TimepickerModule.forRoot(),
    Select2Module,
    FormsModule,
    CommonModule,
    Ng2SmartTableModule,
    ModalModule.forRoot()
  ],
  providers: [QuizApiService, AuthApiService, ManagementApiService, AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptorService,
      multi: true
    }],
})
export class AdminModule { }
