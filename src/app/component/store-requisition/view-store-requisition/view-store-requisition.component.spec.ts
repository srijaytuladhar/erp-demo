import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewStoreRequisitionComponent } from './view-store-requisition.component';

describe('ViewStoreRequisitionComponent', () => {
  let component: ViewStoreRequisitionComponent;
  let fixture: ComponentFixture<ViewStoreRequisitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewStoreRequisitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewStoreRequisitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
