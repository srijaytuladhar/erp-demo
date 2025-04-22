import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProductRequestComponent } from './view-product-request.component';

describe('ViewProductRequestComponent', () => {
  let component: ViewProductRequestComponent;
  let fixture: ComponentFixture<ViewProductRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewProductRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProductRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
