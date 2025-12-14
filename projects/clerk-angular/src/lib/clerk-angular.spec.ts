import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClerkAngular } from './clerk-angular';

describe('ClerkAngular', () => {
  let component: ClerkAngular;
  let fixture: ComponentFixture<ClerkAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClerkAngular]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClerkAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
