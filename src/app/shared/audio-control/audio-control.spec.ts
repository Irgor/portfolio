import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AudioControl } from './audio-control';

describe('AudioControl', () => {
  let component: AudioControl;
  let fixture: ComponentFixture<AudioControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AudioControl],
    }).compileComponents();

    fixture = TestBed.createComponent(AudioControl);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
