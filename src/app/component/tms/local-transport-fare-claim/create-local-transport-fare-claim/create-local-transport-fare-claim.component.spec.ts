import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateLocalTransportFareClaimComponent } from './create-local-transport-fare-claim.component';

describe('CreateLocalTransportFareClaimComponent', () => {
  let component: CreateLocalTransportFareClaimComponent;
  let fixture: ComponentFixture<CreateLocalTransportFareClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateLocalTransportFareClaimComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateLocalTransportFareClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
