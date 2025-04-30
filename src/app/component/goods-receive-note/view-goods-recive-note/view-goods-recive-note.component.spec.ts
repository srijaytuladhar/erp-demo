import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewGoodsReciveNoteComponent } from './view-goods-recive-note.component';

describe('ViewGoodsReciveNoteComponent', () => {
  let component: ViewGoodsReciveNoteComponent;
  let fixture: ComponentFixture<ViewGoodsReciveNoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewGoodsReciveNoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewGoodsReciveNoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
