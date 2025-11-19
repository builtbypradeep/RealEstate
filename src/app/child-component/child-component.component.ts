import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { User } from '../../Interface/user';
import { FormsModule, NgModel } from '@angular/forms';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-child-component',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './child-component.component.html',
  styleUrl: './child-component.component.css'
})
export class ChildComponentComponent {

@Input() formVisibile = false;
  @Output() userCreated  = new EventEmitter<User>();

  newUser: User = {
    firstName: "",
    lastName: "",
    contact: ""

  };

  onSumbit(){

    if (this.newUser.firstName && this.newUser.lastName && this.newUser.contact){
      this.userCreated.emit(this.newUser);

      this.newUser = { firstName: '', lastName: '', contact: '' };
    }
    else{
      alert("PLease fill all the fields.");
    }

  }


}
