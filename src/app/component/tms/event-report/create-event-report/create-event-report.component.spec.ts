import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEventReportComponent } from './create-event-report.component';

describe('CreateEventReportComponent', () => {
  let component: CreateEventReportComponent;
  let fixture: ComponentFixture<CreateEventReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEventReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEventReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
