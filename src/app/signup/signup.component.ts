import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Route, RouterLink } from '@angular/router';
import { SignUp } from '../../Interface/signup';
import { UserService } from '../../Service/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  signupReq : SignUp = {
    name : "",
    email : "",
    password : "",
    phone : ""

  };
 
  constructor(private signupService : UserService, private router : Router) { }


  onSubmit(){
    if (this.signupReq.name != null && this.signupReq.email != null &&
      this.signupReq.password != null && this.signupReq.phone != null
    )
    {
      this.signupService.registerUser(this.signupReq).subscribe({
        next : (res) =>{
          //alert("User registered successfully!");
          //this.signupReq = {name : "",email : "",password : "",phone : "" }
          this.router.navigate(['']);
        },
        error : (err) => {
          alert(err.error);
        }
      })
    }
  }
}
