import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
    selector: 'navbar-root',
    templateUrl: './navbar.copmonent.html',
    imports: [RouterOutlet]
})

export class navbarcoponent implements OnInit {

explore: any;
    constructor() { }
location=inject(Location)
router=inject(Router)
onclickprofile(){
    this.router.navigate(['/profile'])
}
onclickexplore(){
    this.router.navigate(['/explore'])
}
    onclicknotification(){
        this.router.navigate(['/notifiction'])
    }
    // onclickmainpage(){
    //     this.router.navigate(['/mainpage'])
    // }
    ngOnInit() { }
}