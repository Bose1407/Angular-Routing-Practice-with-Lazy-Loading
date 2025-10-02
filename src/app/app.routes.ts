import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { About } from './about/about';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'home',component:Home},
    {path:'signin',component:Signin},
    {path:'signup',component:Signup},
    {path:'about/:id',loadComponent:()=>import("./about/about").then(c=>c.About)}
];

