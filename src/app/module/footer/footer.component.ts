import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'com-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  YEAR = new Date().getFullYear();


  constructor(
    public router:Router
  ) { }

  ngOnInit(): void {

  }

  redirect(page:any){
    this.router.navigateByUrl(`${page}`)
  }

}
