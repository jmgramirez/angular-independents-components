import { Component, EventEmitter, Output, signal } from '@angular/core';
import { EncabezadoComponent } from "./encabezado/encabezado.component";
import { Usuario } from "./usuario/usuario";
import { USUARIOS_FALSOS } from './usuarios-falsos';
import { Tareas } from './tareas/tareas';
import { TareaNueva } from "./tareas/tarea-nueva/tarea-nueva";

@Component({
  selector: 'app-root',
  imports: [EncabezadoComponent, Usuario, Tareas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  usuarios: any = USUARIOS_FALSOS;
  userSelected!:any;
  
  usuarioSeleccionado(id: string): void {
    this.userSelected = this.usuarios.find((u: any) => u.id === id);

  }

}
