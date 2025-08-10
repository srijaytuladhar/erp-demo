import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProductRequestComponent } from './edit-product-request.component';

describe('EditProductRequestComponent', () => {
  let component: EditProductRequestComponent;
  let fixture: ComponentFixture<EditProductRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditProductRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProductRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
