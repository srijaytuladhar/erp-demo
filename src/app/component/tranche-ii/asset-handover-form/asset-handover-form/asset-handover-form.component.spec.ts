import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetHandoverFormComponent } from './asset-handover-form.component';

describe('AssetHandoverFormComponent', () => {
  let component: AssetHandoverFormComponent;
  let fixture: ComponentFixture<AssetHandoverFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetHandoverFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetHandoverFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
