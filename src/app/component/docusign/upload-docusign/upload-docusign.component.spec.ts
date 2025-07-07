import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadDocusignComponent } from './upload-docusign.component';

describe('UploadDocusignComponent', () => {
  let component: UploadDocusignComponent;
  let fixture: ComponentFixture<UploadDocusignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadDocusignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadDocusignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
