import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProgramProcurementAdvanceRequestComponent } from './create-program-procurement-advance-request.component';

describe('CreateProgramProcurementAdvanceRequestComponent', () => {
  let component: CreateProgramProcurementAdvanceRequestComponent;
  let fixture: ComponentFixture<CreateProgramProcurementAdvanceRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateProgramProcurementAdvanceRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateProgramProcurementAdvanceRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
