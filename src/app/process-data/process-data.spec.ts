import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessData } from './process-data';

describe('ProcessData', () => {
  let component: ProcessData;
  let fixture: ComponentFixture<ProcessData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
