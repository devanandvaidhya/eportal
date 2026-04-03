import { Routes } from '@angular/router';
import { Signup } from './components/shared/signup/signup';
import { Aboutus } from './components/shared/aboutus/aboutus';
import { Home } from './components/shared/home/home';

export const routes: Routes = [
    {path:'register',component:Signup},
    {path:'aboutus',component:Aboutus},
    {path:'home',component:Home},
];
