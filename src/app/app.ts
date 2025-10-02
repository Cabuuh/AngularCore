import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderLayout} from './shared/header-layout/header-layout';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, HeaderLayout, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

 // username = '';
 // password = '';
 //
 //  login() {
 //    alert(`Đăng nhập với User: ${this.username}, Password: ${this.password}`);
 //  }
 }



