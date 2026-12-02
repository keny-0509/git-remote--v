import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from './header/header'; // Ajusta la ruta si es necesario según tu carpeta
import { Nav } from './nav/nav';         // Ajusta la ruta si es necesario según tu carpeta

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterModule, Header, Nav], // <--- ¡Aquí está la magia!
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main {
}

