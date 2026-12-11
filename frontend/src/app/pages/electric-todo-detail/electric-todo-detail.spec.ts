import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectricTodoDetail } from './electric-todo-detail';

describe('ElectricTodoDetail', () => {
  let component: ElectricTodoDetail;
  let fixture: ComponentFixture<ElectricTodoDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectricTodoDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ElectricTodoDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
