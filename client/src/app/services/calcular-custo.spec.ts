import { TestBed } from '@angular/core/testing';

import { CalcularCusto } from './calcular-custo';

describe('CalcularCusto', () => {
  let service: CalcularCusto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalcularCusto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
