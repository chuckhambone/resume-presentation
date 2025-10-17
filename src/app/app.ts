import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <div [ngClass]="{'home-background': isHomeRoute, 'other-background': !isHomeRoute}">
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: ['./app.css']
})

export class App implements OnInit {
  backgroundImage: string = 'url(../../public/images/banner-images/banner-image-1.jpg)';
  isHomeRoute: boolean = false;

  title = 'angular-routing';

  constructor(private router: Router) {
  }

  ngOnInit() {
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe((event: NavigationEnd) => {
    this.isHomeRoute = event.urlAfterRedirects === '/home'; // Adjust route as needed
  });
  }

  // updateBackgroundImage(url: string) {
  //   // Implement logic to determine background image based on the URL
  //   if (url.includes('/home')) {
  //     this.backgroundImage = 'url(public/images/Bike-Ride2.png)';
  //   } else if (url.includes('/about')) {
  //     this.backgroundImage = 'url(public/images/Bike-Ride2.png)';
  //   } else {
  //     this.backgroundImage = 'url(public/images/Bike-Ride2.png)';
  //   }
  // }

  public First() {
    this.router.navigate(['/First']);
  }

    imageUrl: string = '../../public/images/Bike-Ride.png';
    isFadedOut: boolean = false;

    toggleFade() {
        this.isFadedOut = !this.isFadedOut;
    }
}

