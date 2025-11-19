import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Login } from '../../Interface/login';
import { UserService } from '../../Service/user.service';
import { empty } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private userservice: UserService, private router: Router) { }

  loginReq: Login = {
    email: "",
    password: ""
  };


  onSubmit() {
    //call login api method
    if (this.loginReq.email != null && this.loginReq.password != null) {
      this.userservice.loginUser(this.loginReq.email, this.loginReq.password).subscribe({
        next: (res) => {
          this.userservice.setToken(res.token);
          console.log(res.token);
          this.router.navigate(['']);
        },
        error: (err) => {
          if (err.status === 404) {
            if (confirm("User not found. Would you like to sign up?")) {
              this.router.navigate(['/signup']);
            }
          }
          else {
            alert("Login failed. Please check your credentials.");
          }

        }
      });
    }
    else {
      alert("Please fill all fields.");
    }

  }
}
