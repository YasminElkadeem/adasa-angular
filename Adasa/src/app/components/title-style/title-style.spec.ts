import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TitleStyle } from './title-style';

describe('TitleStyle', () => {
  let component: TitleStyle;
  let fixture: ComponentFixture<TitleStyle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitleStyle],
    }).compileComponents();

    fixture = TestBed.createComponent(TitleStyle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
