import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendDocusignComponent } from './send-docusign.component';

describe('SendDocusignComponent', () => {
  let component: SendDocusignComponent;
  let fixture: ComponentFixture<SendDocusignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendDocusignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendDocusignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
