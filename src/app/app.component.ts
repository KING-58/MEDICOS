import { Component } from '@angular/core';
import { MedicosComponent } from './medicos/medicos.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MedicosComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'King_proyecto';
}
