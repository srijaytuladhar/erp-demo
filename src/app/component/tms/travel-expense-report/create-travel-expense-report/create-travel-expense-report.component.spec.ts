import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTravelExpenseReportComponent } from './create-travel-expense-report.component';

describe('CreateTravelExpenseReportComponent', () => {
  let component: CreateTravelExpenseReportComponent;
  let fixture: ComponentFixture<CreateTravelExpenseReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTravelExpenseReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateTravelExpenseReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
