import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProgramProcurementAdvanceRequestComponent } from './edit-program-procurement-advance-request.component';

describe('EditProgramProcurementAdvanceRequestComponent', () => {
  let component: EditProgramProcurementAdvanceRequestComponent;
  let fixture: ComponentFixture<EditProgramProcurementAdvanceRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditProgramProcurementAdvanceRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProgramProcurementAdvanceRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
