import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartyBookingSuccessComponent } from './party-booking-success.component';

describe('PartyBookingSuccessComponent', () => {
  let component: PartyBookingSuccessComponent;
  let fixture: ComponentFixture<PartyBookingSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PartyBookingSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartyBookingSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
