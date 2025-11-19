import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { PropertyPageComponent } from './property-page/property-page.component';
import { PropertyDetailsComponent } from './property-details/property-details.component';

export const routes: Routes = [

    {path:'', component:HomeComponent},
     {path:'login', component:LoginComponent},//login
    {path:'signup', component:SignupComponent}, // signup
    {path:'properties', component:PropertyPageComponent} ,
    {path:'propertydetails', component:PropertyDetailsComponent},
     { path: 'properties/propertydetails/:id', component: PropertyDetailsComponent },
     { path: 'properties/propertylist/:id', component: PropertyPageComponent }
];
