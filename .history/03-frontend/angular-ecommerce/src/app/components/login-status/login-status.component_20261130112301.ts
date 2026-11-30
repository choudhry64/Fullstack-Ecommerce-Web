
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login-status',
  templateUrl: './login-status.component.html',
  styleUrls: ['./login-status.component.css']
})
export class LoginStatusComponent implements OnInit {

  isAuthenticated = false;
  userFullName = '';

  ngOnInit(): void {
    this.checkLogin();
  }

  checkLogin(): void {
    this.isAuthenticated = sessionStorage.getItem('demoLogin') === 'true';
    this.userFullName = this.isAuthenticated ? 'Demo User' : '';
  }

  logout(): void {
    sessionStorage.removeItem('demoLogin');
    this.checkLogin();
  }
}
