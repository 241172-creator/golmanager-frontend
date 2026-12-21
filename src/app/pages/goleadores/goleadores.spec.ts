import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Goleadores } from './goleadores';

describe('Goleadores', () => {
  let component: Goleadores;
  let fixture: ComponentFixture<Goleadores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Goleadores],
    }).compileComponents();

    fixture = TestBed.createComponent(Goleadores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
