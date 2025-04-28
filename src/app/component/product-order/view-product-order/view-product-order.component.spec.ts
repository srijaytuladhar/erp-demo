import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProductOrderComponent } from './view-product-order.component';

describe('ViewProductOrderComponent', () => {
  let component: ViewProductOrderComponent;
  let fixture: ComponentFixture<ViewProductOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewProductOrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProductOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
