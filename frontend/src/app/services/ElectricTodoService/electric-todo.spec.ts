import { TestBed } from '@angular/core/testing';

import { ElectricTodo } from '../../electric-todo';

describe('ElectricTodo', () => {
  let service: ElectricTodo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ElectricTodo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
