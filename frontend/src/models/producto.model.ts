/**
 * Interfaz que representa un producto en el inventario
 * del Minimercado Las Dos Palmas.
 */
export interface Producto {
  id_producto?: number;
  nombre_producto: string;
  precio: number;
  stock: number;
  id_categoria: number;
  nombre_categoria?: string;
}

/**
 * Interfaz que representa una categoría de productos.
 */
export interface Categoria {
  id_categoria: number;
  nombre_categoria: string;
  descripcion?: string;
}

/**
 * Estructura estándar de respuesta JSON retornada por los controladores PHP.
 */
export interface RespuestaApi {
  resultado: string;
  mensaje: string;
}