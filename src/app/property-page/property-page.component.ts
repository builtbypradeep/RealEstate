import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Properties } from '../../Interface/property';
import { UserService } from '../../Service/user.service';
import { ActivatedRoute, RouterLink, RouterModule } from "@angular/router";
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-property-page',
  imports: [FormsModule, NgIf, NgFor, RouterLink, RouterModule],
  templateUrl: './property-page.component.html',
  styleUrl: './property-page.component.css'
})
export class PropertyPageComponent {

  properties : Properties[] = [];
  isLoading = true;
  errorMessage = '';
  id : number = 0;
  searchProp = new Subject<string>();

  constructor(private userService : UserService, private route : ActivatedRoute){}


  ngOnInit() : void
  {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.searchProp.pipe(debounceTime(300)).subscribe(keyword =>{
      if (keyword.trim().length === 0){
        this.loadProperties();
        return;
      }
      this.userService.searchProperties(keyword).subscribe(res =>{
        this.properties = res;
      });
    })
    this.loadProperties();

  }

  loadProperties()
  {
    if (this.id == 0){
      this.userService.getProperties().subscribe({
      next : (res) =>{
        this.properties = res;
        this.isLoading = false;
      },
      error : (err) =>{
        this.errorMessage = "Failed to load properties.";
        this.isLoading = false;
      }
    })
    }
    else{
      this.userService.getPropertyByCategoryId(this.id).subscribe({
        next : (res) =>{
          this.properties = res;
          this.isLoading = false;
        },
        error : (err) =>{
          this.errorMessage = "Failed to load properties.";
          this.isLoading = false;
        }
      })
    }   
  }

//   onSearch(event : any){
// const keyword = event.target.value.trim();

// if (keyword.length === 0){
// this.loadProperties();
// return;
// }

// this.userService.searchProperties(keyword).subscribe({
//   next : res =>{
//     this.properties = res;
//   }
// });
//   }

onSearch(event : any){
this.searchProp.next(event.target.value);
}
}
