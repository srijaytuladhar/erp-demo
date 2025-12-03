import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditLocalTransportFareClaimComponent } from './edit-local-transport-fare-claim.component';

describe('EditLocalTransportFareClaimComponent', () => {
  let component: EditLocalTransportFareClaimComponent;
  let fixture: ComponentFixture<EditLocalTransportFareClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditLocalTransportFareClaimComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditLocalTransportFareClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
