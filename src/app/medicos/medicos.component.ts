import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

interface Medico {
  nombre: string;
  especialidad: string;
  disponible: boolean;
  foto: string;
}

@Component({
  selector: 'app-medicos',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './medicos.component.html',
  styleUrls: ['./medicos.component.css']
})
export class MedicosComponent {

medicos: Medico[] = [
  { nombre: 'Dr. Richard James', especialidad: 'General physician', disponible: true, foto: "medico_01.jpg" },
  { nombre: 'Dr. Michael Brown', especialidad: 'Cardiologist', disponible: true, foto: "medico2.jpg" },
  { nombre: 'Dr. David Wilson', especialidad: 'Dermatologist', disponible: true, foto: 'medico3.jfif' },
  { nombre: 'Dr. Robert Martinez', especialidad: 'Neurologist', disponible: true, foto: 'medico4.jfif' },
  { nombre: 'Dr. James Anderson', especialidad: 'Orthopedic Surgeon', disponible: true, foto: 'medico5.jpg' },
  { nombre: 'Dr. William Clark', especialidad: 'Pediatrician', disponible: true, foto: "medico6.jpg" },
  { nombre: 'Dr. Thomas Lewis', especialidad: 'Oncologist', disponible: true, foto: "medico7.jpg" },
  { nombre: 'Dr. Daniel Walker', especialidad: 'Endocrinologist', disponible: true, foto: "medico8.jpg" },
  { nombre: 'Dr. Christopher Hall', especialidad: 'Urologist', disponible: true, foto: 'medico9.jpg' },
  { nombre: 'Dr. Matthew Young', especialidad: 'Pulmonologist', disponible: true, foto: 'medico10.jpg' },
  { nombre: 'Dra. Emily Davis', especialidad: 'Gynecologist', disponible: true, foto: 'medico11.jpg' },
  { nombre: 'Dra. Sarah Thompson', especialidad: 'Ophthalmologist', disponible: true, foto: "medico12.jpg" }
];



}
