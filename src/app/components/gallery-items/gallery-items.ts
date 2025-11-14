import { Component, EventEmitter, Input, input, inputBinding, Output, output } from '@angular/core';

@Component({
  selector: 'app-gallery-items',
  imports: [],
  templateUrl: './gallery-items.html',
  styleUrl: './gallery-items.css'
})
export class GalleryItems {
@Input() img!:string
@Input() title!:string|undefined
@Input() id!:number
@Output() ondelete=new EventEmitter
}
