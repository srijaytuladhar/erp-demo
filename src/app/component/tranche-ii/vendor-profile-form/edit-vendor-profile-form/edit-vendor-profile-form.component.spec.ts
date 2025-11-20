import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVendorProfileFormComponent } from './edit-vendor-profile-form.component';

describe('EditVendorProfileFormComponent', () => {
  let component: EditVendorProfileFormComponent;
  let fixture: ComponentFixture<EditVendorProfileFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditVendorProfileFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditVendorProfileFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
