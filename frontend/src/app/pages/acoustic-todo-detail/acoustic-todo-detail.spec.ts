import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcousticTodoDetail } from './acoustic-todo-detail';

describe('AcousticTodoDetail', () => {
  let component: AcousticTodoDetail;
  let fixture: ComponentFixture<AcousticTodoDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcousticTodoDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(AcousticTodoDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
