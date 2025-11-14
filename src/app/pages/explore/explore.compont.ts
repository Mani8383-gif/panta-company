import { JsonPipe, Location } from '@angular/common';
import { Component, computed, Inject, inject, OnInit, signal } from '@angular/core';
import { SearchService } from './explore.service';
import { carditems } from './search.model';
import { pipe } from 'rxjs';
import { GalleryItems } from "../../components/gallery-items/gallery-items";

@Component({
    selector: 'explore-root',
    templateUrl: './explore.component.html',
    providers:[SearchService ],
    imports: [JsonPipe, GalleryItems]
})

export class explorecopmonent implements OnInit {
    searchservice=inject(SearchService)
    gelleryitem!:carditems[]
    constructor() { }
    location=inject(Location)
back(){
    this.location.back()
}
    ngOnInit() { 
this.searchservice.getgalleryitems().subscribe({
    next:((_res)=>{
this.gelleryitem=_res as carditems[]
    })
})


// const esm=signal('hello')
// esm.set('world')
// console.log(esm());
// const count=signal(5)
// const doublecount=(computed(()=> count()*10))
// console.log(doublecount());
    const user=signal([
         { id: 1, text: "learn signals", done: false },
  { id: 2, text: "practice angular", done: false }
   ] )
   
    
    // user.update(x=>({
    //     ...x,
    //  age:x.age+1
    // }))
    // console.log(user());
}
}