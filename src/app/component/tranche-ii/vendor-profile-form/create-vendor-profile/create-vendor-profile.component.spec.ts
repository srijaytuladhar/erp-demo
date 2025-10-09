import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVendorProfileComponent } from './create-vendor-profile.component';

describe('CreateVendorProfileComponent', () => {
  let component: CreateVendorProfileComponent;
  let fixture: ComponentFixture<CreateVendorProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVendorProfileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVendorProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
