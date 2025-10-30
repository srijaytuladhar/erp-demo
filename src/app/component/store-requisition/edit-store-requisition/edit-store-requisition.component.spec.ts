import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditStoreRequisitionComponent } from './edit-store-requisition.component';

describe('EditStoreRequisitionComponent', () => {
  let component: EditStoreRequisitionComponent;
  let fixture: ComponentFixture<EditStoreRequisitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditStoreRequisitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditStoreRequisitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
