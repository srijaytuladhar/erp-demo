import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProgramProcurementAdvanceRequestComponent } from './view-program-procurement-advance-request.component';

describe('ViewProgramProcurementAdvanceRequestComponent', () => {
  let component: ViewProgramProcurementAdvanceRequestComponent;
  let fixture: ComponentFixture<ViewProgramProcurementAdvanceRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewProgramProcurementAdvanceRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProgramProcurementAdvanceRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
