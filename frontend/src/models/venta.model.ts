export interface Venta {
  id_venta?: number;
  fecha_venta: string;
  id_cliente: number;
  id_producto: number;
  cliente?: string;
  nombre_producto?: string;
  cantidad: number;
  total_pagado: number;
  estado?: 'COMPLETADA' | 'ANULADA';
}

export interface Cliente {
  id_cliente: number;
  nombres: string;
  apellidos: string;
  documento?: string;
}

export interface RespuestaVenta {
  resultado: string;
  mensaje: string;
}
