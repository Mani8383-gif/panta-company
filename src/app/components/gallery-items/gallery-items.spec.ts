import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryItems } from './gallery-items';

describe('GalleryItems', () => {
  let component: GalleryItems;
  let fixture: ComponentFixture<GalleryItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleryItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GalleryItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
