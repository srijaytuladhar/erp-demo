import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTravelExpenseReportComponent } from './edit-travel-expense-report.component';

describe('EditTravelExpenseReportComponent', () => {
  let component: EditTravelExpenseReportComponent;
  let fixture: ComponentFixture<EditTravelExpenseReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTravelExpenseReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTravelExpenseReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
