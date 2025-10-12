import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDepreciationSchedulingComponent } from './create-depreciation-scheduling.component';

describe('CreateDepreciationSchedulingComponent', () => {
  let component: CreateDepreciationSchedulingComponent;
  let fixture: ComponentFixture<CreateDepreciationSchedulingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDepreciationSchedulingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateDepreciationSchedulingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
