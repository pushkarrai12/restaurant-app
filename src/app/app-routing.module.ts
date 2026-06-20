import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderSuccessComponent } from './pages/order-success/order-success.component';
import { LoginComponent } from './pages//login/login.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { CartComponent } from './pages/cart/cart.component';
import { MenuComponent } from './pages/menu/menu.component';
import { HomeComponent } from './pages/home/home.component';
import { FoodDetailsComponent } from './pages/food-details/food-details.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { OrderTrackingComponent } from './pages/order-tracking/order-tracking.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { PartyBookingComponent } from './pages/party-booking/party-booking.component';
import { PartyBookingSuccessComponent } from './pages/party-booking-success/party-booking-success.component';

const routes: Routes = [{ path: '', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'order-success', component: OrderSuccessComponent },
{ path: 'food-details', component: FoodDetailsComponent },
{ path: 'admin-dashboard', component: AdminDashboardComponent },
{ path: 'order-tracking', component: OrderTrackingComponent },
{ path: 'user-profile', component: UserProfileComponent },
{ path: 'party-booking', component: PartyBookingComponent },
{ path: 'party-booking-success', component: PartyBookingSuccessComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
