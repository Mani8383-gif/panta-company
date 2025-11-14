import { Routes } from '@angular/router';
import { navbarcoponent } from '../../layouts/navbar-layout/navbar.component';
import { notificationcomponent } from './notification.component';

export const notificationroutes: Routes = [
    {
        path:'',
        component:notificationcomponent
    }
]