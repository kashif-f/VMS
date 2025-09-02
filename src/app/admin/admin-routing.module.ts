import { UsersComponent } from './../views/users/users.component';
import { QuestionComponent } from './../views/question/question.component';
import { DifficultyComponent } from './../views/difficulty/difficulty.component';
import { CourseComponent } from './../views/course/course.component';
import { SectionComponent } from './../views/section/section.component';
import { AuthGuard } from './../guards/auth.guard';
import { HistoryreportComponent } from './../views/historyreport/historyreport.component';
import { DashboardComponent } from '../views/dashboard/dashboard.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule, CanActivate } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'history',
    component: HistoryreportComponent,
    canActivate: [AuthGuard]
  }
  ,
  {
    path: 'course',
    component: CourseComponent,
    canActivate: [AuthGuard]
  }
  ,
  {
    path: 'difficulty',
    component: DifficultyComponent,
    canActivate: [AuthGuard]
  }
  ,
  {
    path: 'question',
    component: QuestionComponent,
    canActivate: [AuthGuard]
  }
  ,
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [AuthGuard]
  }
  ,
  {
    path: 'section',
    component: SectionComponent,
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
