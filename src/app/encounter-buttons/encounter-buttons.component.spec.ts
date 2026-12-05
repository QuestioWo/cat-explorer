import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { EncounterButtonsComponent } from './encounter-buttons.component';

describe('EncounterButtonsComponent', () => {
  let component: EncounterButtonsComponent;
  let fixture: ComponentFixture<EncounterButtonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EncounterButtonsComponent],
      imports: [HttpClientTestingModule]
    });
    fixture = TestBed.createComponent(EncounterButtonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
