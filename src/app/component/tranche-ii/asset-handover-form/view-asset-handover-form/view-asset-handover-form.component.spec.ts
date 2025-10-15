import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAssetHandoverFormComponent } from './view-asset-handover-form.component';

describe('ViewAssetHandoverFormComponent', () => {
  let component: ViewAssetHandoverFormComponent;
  let fixture: ComponentFixture<ViewAssetHandoverFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAssetHandoverFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAssetHandoverFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
