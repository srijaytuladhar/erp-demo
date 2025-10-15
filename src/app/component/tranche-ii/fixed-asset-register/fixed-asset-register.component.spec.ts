import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixedAssetRegisterComponent } from './fixed-asset-register.component';

describe('FixedAssetRegisterComponent', () => {
  let component: FixedAssetRegisterComponent;
  let fixture: ComponentFixture<FixedAssetRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FixedAssetRegisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FixedAssetRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
