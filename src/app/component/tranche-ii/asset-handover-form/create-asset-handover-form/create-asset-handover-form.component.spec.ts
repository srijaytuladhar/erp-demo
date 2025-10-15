import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAssetHandoverFormComponent } from './create-asset-handover-form.component';

describe('CreateAssetHandoverFormComponent', () => {
  let component: CreateAssetHandoverFormComponent;
  let fixture: ComponentFixture<CreateAssetHandoverFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAssetHandoverFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAssetHandoverFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
