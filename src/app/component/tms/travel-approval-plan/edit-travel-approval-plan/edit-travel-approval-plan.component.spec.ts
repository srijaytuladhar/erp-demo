import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTravelApprovalPlanComponent } from './edit-travel-approval-plan.component';

describe('EditTravelApprovalPlanComponent', () => {
  let component: EditTravelApprovalPlanComponent;
  let fixture: ComponentFixture<EditTravelApprovalPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTravelApprovalPlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTravelApprovalPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
