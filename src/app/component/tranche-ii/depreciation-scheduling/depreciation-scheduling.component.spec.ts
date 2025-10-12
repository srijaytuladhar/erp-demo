import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepreciationSchedulingComponent } from './depreciation-scheduling.component';

describe('DepreciationSchedulingComponent', () => {
  let component: DepreciationSchedulingComponent;
  let fixture: ComponentFixture<DepreciationSchedulingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepreciationSchedulingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepreciationSchedulingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
