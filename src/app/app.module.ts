import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';

import { OrderSuccessComponent } from './pages/order-success/order-success.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FoodDetailsComponent } from './pages/food-details/food-details.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { OrderTrackingComponent } from './pages/order-tracking/order-tracking.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { PartyBookingComponent } from './pages/party-booking/party-booking.component';
import { PartyBookingSuccessComponent } from './pages/party-booking-success/party-booking-success.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MenuComponent,
    CartComponent,
    CheckoutComponent,
    AboutComponent,
    ContactComponent,
    LoginComponent,
    OrderSuccessComponent,
    NavbarComponent,
    FooterComponent,
  
    FoodDetailsComponent,
    AdminDashboardComponent,
    OrderTrackingComponent,
    UserProfileComponent,
    PartyBookingComponent,
    PartyBookingSuccessComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
       FormsModule,
        ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
