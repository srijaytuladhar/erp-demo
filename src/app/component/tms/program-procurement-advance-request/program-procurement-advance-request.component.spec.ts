import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramProcurementAdvanceRequestComponent } from './program-procurement-advance-request.component';

describe('ProgramProcurementAdvanceRequestComponent', () => {
  let component: ProgramProcurementAdvanceRequestComponent;
  let fixture: ComponentFixture<ProgramProcurementAdvanceRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramProcurementAdvanceRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramProcurementAdvanceRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
