import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTravelExpenseReportComponent } from './view-travel-expense-report.component';

describe('ViewTravelExpenseReportComponent', () => {
  let component: ViewTravelExpenseReportComponent;
  let fixture: ComponentFixture<ViewTravelExpenseReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTravelExpenseReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewTravelExpenseReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
