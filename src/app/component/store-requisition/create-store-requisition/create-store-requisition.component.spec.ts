import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateStoreRequisitionComponent } from './create-store-requisition.component';

describe('CreateStoreRequisitionComponent', () => {
  let component: CreateStoreRequisitionComponent;
  let fixture: ComponentFixture<CreateStoreRequisitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateStoreRequisitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateStoreRequisitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
