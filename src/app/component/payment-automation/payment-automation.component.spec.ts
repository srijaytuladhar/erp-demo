import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentAutomationComponent } from './payment-automation.component';

describe('PaymentAutomationComponent', () => {
  let component: PaymentAutomationComponent;
  let fixture: ComponentFixture<PaymentAutomationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentAutomationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentAutomationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
