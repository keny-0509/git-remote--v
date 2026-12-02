import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria, Producto, RespuestaApi } from '../models/producto.model';

/**
 * Servicio encargado de gestionar las operaciones CRUD del módulo de Inventario
 * comunicándose con los controladores PHP del backend.
 */
@Injectable({
  providedIn: 'root',
})
export class InventarioService {
  // Inyección del cliente HTTP de Angular
  private readonly http = inject(HttpClient);

  // Ruta base del backend en el servidor local XAMPP
  private readonly baseUrl = 'http://localhost/minimercado las dos palmas/Backend/controladores';
  private readonly productoUrl = `${this.baseUrl}/producto.php`;
  private readonly categoriaUrl = `${this.baseUrl}/categoria.php`;

  /**
   * Consulta el listado completo de productos junto con el nombre de su categoría.
   */
  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.productoUrl}?control=consulta`);
  }

  /**
   * Consulta las categorías disponibles para asociarlas al formulario de productos.
   */
  obtenerCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.categoriaUrl}?control=consulta`);
  }

  /**
   * Envía un nuevo producto al controlador PHP para su registro en MySQL.
   * @param producto Objeto con los datos del producto a insertar
   */
  insertarProducto(producto: Producto): Observable<RespuestaApi> {
    return this.http.post<RespuestaApi>(`${this.productoUrl}?control=insertar`, producto);
  }

  /**
   * Actualiza los datos de un producto existente mediante su identificador.
   * @param id Identificador único del producto
   * @param producto Objeto con los campos modificados
   */
  editarProducto(id: number, producto: Producto): Observable<RespuestaApi> {
    return this.http.post<RespuestaApi>(`${this.productoUrl}?control=editar&id=${id}`, producto);
  }

  /**
   * Elimina un producto de la base de datos por su identificador.
   * @param id Identificador único del producto a eliminar
   */
  eliminarProducto(id: number): Observable<RespuestaApi> {
    return this.http.get<RespuestaApi>(`${this.productoUrl}?control=eliminar&id=${id}`);
  }
}