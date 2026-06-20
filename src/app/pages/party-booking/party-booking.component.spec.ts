import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartyBookingComponent } from './party-booking.component';

describe('PartyBookingComponent', () => {
  let component: PartyBookingComponent;
  let fixture: ComponentFixture<PartyBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PartyBookingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartyBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
