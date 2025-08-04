import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Notfind } from './notfind';

describe('Notfind', () => {
  let component: Notfind;
  let fixture: ComponentFixture<Notfind>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notfind]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Notfind);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
