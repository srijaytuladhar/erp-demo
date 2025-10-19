import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFixedAssetRegisterFormComponent } from './create-fixed-asset-register-form.component';

describe('CreateFixedAssetRegisterFormComponent', () => {
  let component: CreateFixedAssetRegisterFormComponent;
  let fixture: ComponentFixture<CreateFixedAssetRegisterFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateFixedAssetRegisterFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateFixedAssetRegisterFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
