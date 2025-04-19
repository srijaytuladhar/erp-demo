import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLocalTransportFareClaimComponent } from './view-local-transport-fare-claim.component';

describe('ViewLocalTransportFareClaimComponent', () => {
  let component: ViewLocalTransportFareClaimComponent;
  let fixture: ComponentFixture<ViewLocalTransportFareClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewLocalTransportFareClaimComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewLocalTransportFareClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
