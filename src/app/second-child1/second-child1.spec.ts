import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondChild1 } from './second-child1';

describe('SecondChild1', () => {
  let component: SecondChild1;
  let fixture: ComponentFixture<SecondChild1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SecondChild1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondChild1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
