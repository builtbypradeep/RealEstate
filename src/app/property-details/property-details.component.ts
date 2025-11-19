import { Component } from '@angular/core';
import { Properties } from '../../Interface/property';
import { NgIf } from '@angular/common';
import { UserService } from '../../Service/user.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-property-details',
  imports: [NgIf],
  templateUrl: './property-details.component.html',
  styleUrl: './property-details.component.css'
})
export class PropertyDetailsComponent {

  property : Properties = {
    id : 0,
    name : "",
    details : "",
    address : "",
    imageUrel : "",
    price : ""
  };

  constructor(private userervice : UserService, private router : Router, private route: ActivatedRoute){}

  ngOnInit(): void {
    const propertyId = +this.route.snapshot.paramMap.get('id')!;
    this.userervice.getPropertyById(propertyId).subscribe({
      next: (res) => this.property = res,
      error: (err) => console.error(err)
    });
  }

  goBack(){
    this.router.navigate(['/properties'])
  }
}
