import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTravelApprovalPlanComponent } from './view-travel-approval-plan.component';

describe('ViewTravelApprovalPlanComponent', () => {
  let component: ViewTravelApprovalPlanComponent;
  let fixture: ComponentFixture<ViewTravelApprovalPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTravelApprovalPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewTravelApprovalPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
