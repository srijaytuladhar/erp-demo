import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignDocusignComponent } from './sign-docusign.component';

describe('SignDocusignComponent', () => {
  let component: SignDocusignComponent;
  let fixture: ComponentFixture<SignDocusignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignDocusignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignDocusignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
