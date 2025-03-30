import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreRequisitionComponent } from './store-requisition.component';

describe('StoreRequisitionComponent', () => {
  let component: StoreRequisitionComponent;
  let fixture: ComponentFixture<StoreRequisitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreRequisitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoreRequisitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
