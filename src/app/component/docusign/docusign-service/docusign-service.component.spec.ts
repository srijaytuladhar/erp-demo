import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocusignServiceComponent } from './docusign-service.component';

describe('DocusignServiceComponent', () => {
  let component: DocusignServiceComponent;
  let fixture: ComponentFixture<DocusignServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocusignServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocusignServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
