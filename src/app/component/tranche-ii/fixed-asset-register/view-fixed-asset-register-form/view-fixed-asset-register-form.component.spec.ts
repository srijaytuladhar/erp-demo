import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFixedAssetRegisterFormComponent } from './view-fixed-asset-register-form.component';

describe('ViewFixedAssetRegisterFormComponent', () => {
  let component: ViewFixedAssetRegisterFormComponent;
  let fixture: ComponentFixture<ViewFixedAssetRegisterFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewFixedAssetRegisterFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewFixedAssetRegisterFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
