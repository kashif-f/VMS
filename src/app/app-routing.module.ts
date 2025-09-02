import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { P404Component } from './views/p404/p404.component';
import { LoginComponent } from './views/login/login.component';
import { P500Component } from './views/p500/p500.component';
import { DefaultLayoutComponent } from './layout/default-layout/default-layout.component';


const routes: Routes = [{
  path: '',
  redirectTo: 'admin',
  pathMatch: 'full',
},
{
  path: '404',
  component: P404Component,
  data: {
    title: 'Page 404'
  }
},
{
  path: '500',
  component: P500Component,
  data: {
    title: 'Page 500'
  }
},
{
  path: 'login',
  component: LoginComponent
},
{
  path: '',
  component: DefaultLayoutComponent,
  data: {
    title: 'Admin'
  },
  children: [
    {
      path: 'admin',
      loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
    }
  ]
},
{ path: '**', component: P404Component }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
