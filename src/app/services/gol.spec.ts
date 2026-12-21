import { TestBed } from '@angular/core/testing';
import { Gol } from './gol';

describe('Gol', () => {
  let service: Gol;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gol);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
