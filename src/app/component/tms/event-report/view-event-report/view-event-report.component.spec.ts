import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEventReportComponent } from './view-event-report.component';

describe('ViewEventReportComponent', () => {
  let component: ViewEventReportComponent;
  let fixture: ComponentFixture<ViewEventReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewEventReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewEventReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
