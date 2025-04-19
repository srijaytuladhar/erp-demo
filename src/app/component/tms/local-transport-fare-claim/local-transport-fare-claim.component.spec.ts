import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocalTransportFareClaimComponent } from './local-transport-fare-claim.component';

describe('LocalTransportFareClaimComponent', () => {
  let component: LocalTransportFareClaimComponent;
  let fixture: ComponentFixture<LocalTransportFareClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocalTransportFareClaimComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocalTransportFareClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
