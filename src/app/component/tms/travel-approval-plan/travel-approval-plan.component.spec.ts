import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelApprovalPlanComponent } from './travel-approval-plan.component';

describe('TravelApprovalPlanComponent', () => {
  let component: TravelApprovalPlanComponent;
  let fixture: ComponentFixture<TravelApprovalPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelApprovalPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelApprovalPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
