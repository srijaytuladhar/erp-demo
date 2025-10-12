import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDepreciationSchedulingComponent } from './view-depreciation-scheduling.component';

describe('ViewDepreciationSchedulingComponent', () => {
  let component: ViewDepreciationSchedulingComponent;
  let fixture: ComponentFixture<ViewDepreciationSchedulingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDepreciationSchedulingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDepreciationSchedulingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
