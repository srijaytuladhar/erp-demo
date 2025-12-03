import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProductOrderComponent } from './edit-product-order.component';

describe('EditProductOrderComponent', () => {
  let component: EditProductOrderComponent;
  let fixture: ComponentFixture<EditProductOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditProductOrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProductOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
