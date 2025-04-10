import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestTravelApprovalPlanComponent } from './request-travel-approval-plan.component';

describe('RequestTravelApprovalPlanComponent', () => {
  let component: RequestTravelApprovalPlanComponent;
  let fixture: ComponentFixture<RequestTravelApprovalPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestTravelApprovalPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestTravelApprovalPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
