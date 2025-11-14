import { Routes } from '@angular/router';
import { navbarcoponent } from './layouts/navbar-layout/navbar.component';
import { explorecopmonent } from './pages/explore/explore.compont';


export const routes: Routes = [

    {
        path:'',
        pathMatch:'full',
        redirectTo:'home'
    },
    {
        path:'home',
        component:navbarcoponent,
        children:[
            {
                path:'',
                loadChildren: ()=> import('./pages/home/home.routes').then(r => r.homeroutes)

            }
        ]
    },
    {
        path:"explore",
        component:navbarcoponent,
        children:[
            {
                path:'',
                loadChildren:()=>import('./pages/explore/explore.routes').then(r=>r.exploreroutes)
            }
        ]
    }

,


    {
        path:"notifiction",
        component:navbarcoponent,
        children:[
            {
                path:'',
                loadChildren:()=>import('./pages/notification/notification.routes').then(r=>r.notificationroutes)
            }
        ]
    }
];
