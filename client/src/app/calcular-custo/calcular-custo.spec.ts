import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcularCusto } from './calcular-custo';

describe('CalcularCusto', () => {
  let component: CalcularCusto;
  let fixture: ComponentFixture<CalcularCusto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcularCusto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalcularCusto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
