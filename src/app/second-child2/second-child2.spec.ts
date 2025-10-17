import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondChild2 } from './second-child2';

describe('SecondChild2', () => {
  let component: SecondChild2;
  let fixture: ComponentFixture<SecondChild2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SecondChild2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondChild2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
