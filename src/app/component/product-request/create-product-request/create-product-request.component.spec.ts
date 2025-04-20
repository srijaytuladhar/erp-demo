import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProductRequestComponent } from './create-product-request.component';

describe('CreateProductRequestComponent', () => {
  let component: CreateProductRequestComponent;
  let fixture: ComponentFixture<CreateProductRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateProductRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateProductRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
