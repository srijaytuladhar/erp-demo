import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDocusignComponent } from './view-docusign.component';

describe('ViewDocusignComponent', () => {
  let component: ViewDocusignComponent;
  let fixture: ComponentFixture<ViewDocusignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDocusignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDocusignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
