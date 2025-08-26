import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCard } from './manage-card';

describe('ManageCard', () => {
  let component: ManageCard;
  let fixture: ComponentFixture<ManageCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
