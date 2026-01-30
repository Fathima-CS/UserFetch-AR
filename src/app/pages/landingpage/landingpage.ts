import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../service/apiservice';

@Component({
  selector: 'app-landingpage',
  standalone:true,
  imports: [],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css',
})
export class Landingpage implements OnInit {


  user:any=[]
  constructor(private api:Apiservice)
  {}
  ngOnInit(): void {
    this.getUser();
  }

  getUser()
  {
    this.api.getUserApi().subscribe({

      next:(res:any)=>
      {
        console.log(res);
        this.user=res.results[0]
      },
      error:(err:any)=>
      {
        console.log("Error in fetching",err);
      }
    })
  }
}
