import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, RespuestaVenta, Venta } from '../models/venta.model';

export interface NuevoClientePayload {
  nombres: string;
  apellidos: string;
  correo?: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost/minimercado%20las%20dos%20palmas/Backend/controladores';

  obtenerVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(`${this.baseUrl}/venta.php?control=consulta`);
  }

  insertarVenta(venta: Venta): Observable<RespuestaVenta> {
    return this.http.post<RespuestaVenta>(`${this.baseUrl}/venta.php?control=insertar`, venta);
  }

  editarVenta(id: number, venta: Venta): Observable<RespuestaVenta> {
    return this.http.post<RespuestaVenta>(`${this.baseUrl}/venta.php?control=editar&id=${id}`, venta);
  }

  anularVenta(id: number): Observable<RespuestaVenta> {
    return this.http.get<RespuestaVenta>(`${this.baseUrl}/venta.php?control=anular&id=${id}`);
  }

  obtenerClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.baseUrl}/cliente.php?control=consulta`);
  }

  crearCliente(cliente: NuevoClientePayload): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/cliente.php?control=insertar`, cliente);
  }
}
