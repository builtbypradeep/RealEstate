import { Component } from '@angular/core';
import { ChildComponentComponent } from "../child-component/child-component.component";
import { User } from '../../Interface/user';

@Component({
  selector: 'app-parent-component',
  standalone:true,
  imports: [ChildComponentComponent],
  templateUrl: './parent-component.component.html',
  styleUrl: './parent-component.component.css'
})
export class ParentComponentComponent {

  users : User[] = [];
  childVisibility : boolean = false;

  newUser(){
    this.childVisibility = !this.childVisibility;
  }

  
  adduser(newUser : User){
    this.users.push(newUser);
  }

}
