import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthorsCard } from './authors-card';

describe('AuthorsCard', () => {
  let component: AuthorsCard;
  let fixture: ComponentFixture<AuthorsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthorsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
