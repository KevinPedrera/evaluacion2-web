import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { Registro } from "./shared/registro/registro";
import { Login } from "./shared/login/login";
import { NavBar } from "./shared/nav-bar/nav-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Registro, Login, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  ngOnInit(): void {
    initFlowbite();
  }
  
}