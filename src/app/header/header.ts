import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  constructor(private router: Router) {}

  // logout() {
  //   localStorage.removeItem('isLoggedIn'); // or your logic
  //   this.router.navigate(['/login']);
  // }
//   logout() {
//   const confirmed = confirm("Are you sure you want to logout?");
//   if (confirmed) {
//     localStorage.removeItem('isLoggedIn'); // or your logic
//     this.router.navigate(['/login']);
//   }
// }
showLogoutPopup = false;

confirmLogout() {
  localStorage.removeItem('isLoggedIn'); // Your logic
  this.showLogoutPopup = false;
  this.router.navigate(['/login']);
}
}
