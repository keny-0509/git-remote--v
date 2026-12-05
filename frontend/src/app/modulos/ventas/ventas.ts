import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cliente, Venta } from '../../../models/venta.model';
import { Producto } from '../../../models/producto.model';
import { VentaService } from '../../../services/venta.service';
import { InventarioService } from '../../../services/inventario.service';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './ventas.css',
  templateUrl: './ventas.html',
})
export class Ventas implements OnInit {
  private readonly ventaService = inject(VentaService);
  private readonly inventarioService = inject(InventarioService);
  private readonly cdr = inject(ChangeDetectorRef);

  ventas: Venta[] = [];
  clientes: Cliente[] = [];
  productos: Producto[] = [];

  terminoBusqueda = '';
  textoCliente = '';
  textoProducto = '';

  ventaForm: Venta = this.inicializarVenta();
  editando = false;

  mostrarModalCliente = false;
  guardandoCliente = false;
  nuevoClienteForm = {
    nombres: '',
    apellidos: '',
    correo: '',
    telefono: '',
  };

  cargando = false;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  ngOnInit(): void {
    this.cargarVentas();
    this.cargarClientes();
    this.cargarProductos();
  }

  private obtenerFechaHoy(): string {
    return new Date().toISOString().split('T')[0];
  }

  private inicializarVenta(): Venta {
    return {
      fecha_venta: this.obtenerFechaHoy(),
      id_cliente: 0,
      id_producto: 0,
      cantidad: 1,
      total_pagado: 0,
      estado: 'COMPLETADA',
    };
  }

  private nombreCliente(c: Cliente): string {
    return `${c.nombres ?? ''} ${c.apellidos ?? ''}`.trim();
  }

  private etiquetaProducto(p: Producto): string {
    return `${p.nombre_producto} ($${Number(p.precio || 0).toLocaleString('es-CO')} - Stock: ${p.stock})`;
  }

  cargarVentas(): void {
    this.cargando = true;
    this.ventaService.obtenerVentas().subscribe({
      next: (respuesta) => {
        this.ventas = Array.isArray(respuesta) ? respuesta : [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargando = false;
        this.mostrarAlerta('Error al cargar el historial de ventas.', 'danger');
        this.cdr.detectChanges();
      },
    });
  }

  cargarClientes(): void {
    this.ventaService.obtenerClientes().subscribe({
      next: (respuesta) => {
        this.clientes = Array.isArray(respuesta) ? respuesta : [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.mostrarAlerta('No se pudieron cargar los clientes.', 'danger');
      },
    });
  }

  cargarProductos(): void {
    this.inventarioService.obtenerProductos().subscribe({
      next: (respuesta) => {
        this.productos = Array.isArray(respuesta) ? respuesta : [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.mostrarAlerta('No se pudieron cargar los productos.', 'danger');
      },
    });
  }

  alCambiarCliente(): void {
    const valor = this.textoCliente.trim().toLowerCase();
    if (!valor) {
      this.ventaForm.id_cliente = 0;
      return;
    }

    const encontrado = this.clientes.find(
      (c) => this.nombreCliente(c).toLowerCase() === valor
    );
    this.ventaForm.id_cliente = encontrado ? Number(encontrado.id_cliente) : 0;
  }

  abrirModalCliente(): void {
    const partes = this.textoCliente.trim().split(/\s+/);
    this.nuevoClienteForm = {
      nombres: partes[0] || '',
      apellidos: partes.slice(1).join(' ') || '',
      correo: '',
      telefono: '',
    };
    this.mostrarModalCliente = true;
    this.cdr.detectChanges();
  }

  cerrarModalCliente(): void {
    this.mostrarModalCliente = false;
    this.guardandoCliente = false;
    this.cdr.detectChanges();
  }

  guardarClienteModal(): void {
    const nombres = this.nuevoClienteForm.nombres.trim();
    const apellidos = this.nuevoClienteForm.apellidos.trim();
    const correo = this.nuevoClienteForm.correo.trim();
    const telefono = this.nuevoClienteForm.telefono.trim();

    if (!nombres || !apellidos) {
      this.mostrarAlerta('Ingresa al menos nombres y apellidos del cliente.', 'danger');
      return;
    }

    this.guardandoCliente = true;
    this.ventaService.crearCliente({ nombres, apellidos, correo, telefono }).subscribe({
      next: (res: any) => {
        this.guardandoCliente = false;
        if (res?.resultado === 'ERROR') {
          this.mostrarAlerta(res.mensaje || 'No se pudo registrar el cliente.', 'danger');
          return;
        }

        this.ventaService.obtenerClientes().subscribe({
          next: (lista) => {
            this.clientes = Array.isArray(lista) ? lista : [];
            const creado =
              (res?.id_cliente
                ? this.clientes.find((c) => Number(c.id_cliente) === Number(res.id_cliente))
                : undefined) ||
              this.clientes.find(
                (c) => this.nombreCliente(c).toLowerCase() === `${nombres} ${apellidos}`.toLowerCase()
              );

            if (creado) {
              this.ventaForm.id_cliente = Number(creado.id_cliente);
              this.textoCliente = this.nombreCliente(creado);
            } else {
              this.textoCliente = `${nombres} ${apellidos}`;
            }

            this.cerrarModalCliente();
            this.mostrarAlerta(res?.mensaje || 'Cliente registrado y seleccionado.', 'success');
          },
        });
      },
      error: (err) => {
        this.guardandoCliente = false;
        const detalle = err?.error?.mensaje || err?.message || 'Error al registrar el cliente.';
        this.mostrarAlerta(detalle, 'danger');
      },
    });
  }

  alCambiarProducto(): void {
    const consulta = this.textoProducto.trim().toLowerCase();
    if (!consulta) {
      this.ventaForm.id_producto = 0;
      this.ventaForm.total_pagado = 0;
      this.cdr.detectChanges();
      return;
    }

    const encontrado = this.productos.find((p) => {
      const nombre = (p.nombre_producto ?? '').trim().toLowerCase();
      const etiqueta = this.etiquetaProducto(p).toLowerCase();
      return (
        etiqueta === consulta ||
        nombre === consulta ||
        (nombre.length > 0 && consulta.startsWith(nombre + ' ('))
      );
    });

    this.ventaForm.id_producto = encontrado ? Number(encontrado.id_producto) : 0;
    this.calcularTotal();
    this.cdr.detectChanges();
  }

  calcularTotal(): void {
    const productoSeleccionado = this.productos.find(
      (p) => Number(p.id_producto) === Number(this.ventaForm.id_producto)
    );
    const precioUnitario = productoSeleccionado ? Number(productoSeleccionado.precio) : 0;
    const cantidad = Number(this.ventaForm.cantidad) || 0;
    this.ventaForm.total_pagado = precioUnitario * cantidad;
  }

  guardarVenta(): void {
    this.alCambiarCliente();
    this.alCambiarProducto();

    if (!this.ventaForm.fecha_venta) {
      this.mostrarAlerta('Selecciona la fecha de la venta.', 'danger');
      return;
    }

    const nombreClienteEscrito = this.textoCliente.trim();
    if (!nombreClienteEscrito) {
      this.mostrarAlerta('Escribe o selecciona un cliente.', 'danger');
      return;
    }

    if (!this.ventaForm.id_producto || Number(this.ventaForm.id_producto) === 0) {
      this.mostrarAlerta('Selecciona un producto válido de la lista.', 'danger');
      return;
    }

    if (this.ventaForm.cantidad <= 0) {
      this.mostrarAlerta('La cantidad debe ser mayor a 0.', 'danger');
      return;
    }

    const productoSeleccionado = this.productos.find(
      (p) => Number(p.id_producto) === Number(this.ventaForm.id_producto)
    );

    if (!this.editando && productoSeleccionado && this.ventaForm.cantidad > Number(productoSeleccionado.stock)) {
      this.mostrarAlerta(`Stock insuficiente. Disponible: ${productoSeleccionado.stock} unidades.`, 'danger');
      return;
    }

    if (this.ventaForm.id_cliente && Number(this.ventaForm.id_cliente) > 0) {
      this.ejecutarGuardadoVenta();
      return;
    }

    const partes = nombreClienteEscrito.split(/\s+/);
    const nombres = partes[0];
    const apellidos = partes.slice(1).join(' ');

    this.ventaService.crearCliente({ nombres, apellidos }).subscribe({
      next: (res: any) => {
        if (res?.resultado === 'ERROR') {
          this.mostrarAlerta(res.mensaje || 'No se pudo registrar el cliente nuevo.', 'danger');
          return;
        }

        if (res?.id_cliente) {
          this.ventaForm.id_cliente = Number(res.id_cliente);
          this.cargarClientes();
          this.ejecutarGuardadoVenta();
        } else {
          this.ventaService.obtenerClientes().subscribe({
            next: (lista) => {
              this.clientes = Array.isArray(lista) ? lista : [];
              const creado = this.clientes.find(
                (c) => this.nombreCliente(c).toLowerCase() === nombreClienteEscrito.toLowerCase()
              );
              if (!creado) {
                this.mostrarAlerta(
                  res?.mensaje || 'El cliente se creó, pero no se encontró su ID en la consulta.',
                  'danger'
                );
                return;
              }
              this.ventaForm.id_cliente = Number(creado.id_cliente);
              this.ejecutarGuardadoVenta();
            },
            error: () => {
              this.mostrarAlerta('El cliente se guardó, pero falló al recargar la lista de clientes.', 'danger');
            },
          });
        }
      },
      error: (err) => {
        const detalle = err?.error?.mensaje || err?.message || 'Error al crear el cliente automáticamente.';
        this.mostrarAlerta(detalle, 'danger');
      },
    });
  }

  private ejecutarGuardadoVenta(): void {
    if (this.editando && this.ventaForm.id_venta) {
      this.ventaService.editarVenta(this.ventaForm.id_venta, this.ventaForm).subscribe({
        next: (res) => {
          this.mostrarAlerta(res.mensaje || 'Venta actualizada correctamente.', 'success');
          this.limpiarFormulario();
          this.cargarVentas();
          this.cargarProductos();
        },
        error: () => {
          this.mostrarAlerta('Ocurrió un error al actualizar la venta.', 'danger');
        },
      });
    } else {
      this.ventaService.insertarVenta(this.ventaForm).subscribe({
        next: (res) => {
          this.mostrarAlerta(res.mensaje || 'Venta registrada correctamente.', 'success');
          this.limpiarFormulario();
          this.cargarVentas();
          this.cargarProductos();
        },
        error: () => {
          this.mostrarAlerta('Ocurrió un error al registrar la venta.', 'danger');
        },
      });
    }
  }

  seleccionarParaEditar(item: Venta): void {
    if (item.estado === 'ANULADA') {
      this.mostrarAlerta('No se puede editar una venta que ya está anulada.', 'danger');
      return;
    }

    this.ventaForm = {
      id_venta: item.id_venta,
      fecha_venta: item.fecha_venta,
      id_cliente: Number(item.id_cliente),
      id_producto: Number(item.id_producto),
      cantidad: Number(item.cantidad),
      total_pagado: Number(item.total_pagado),
      estado: item.estado,
    };

    const cli = this.clientes.find((c) => Number(c.id_cliente) === Number(item.id_cliente));
    this.textoCliente = cli ? this.nombreCliente(cli) : (item.cliente ?? '');

    const prod = this.productos.find((p) => Number(p.id_producto) === Number(item.id_producto));
    this.textoProducto = prod ? this.etiquetaProducto(prod) : (item.nombre_producto ?? '');

    this.editando = true;
    this.cdr.detectChanges();
  }

  anularVenta(item: Venta): void {
    if (!item.id_venta || item.estado === 'ANULADA') return;

    const confirmar = window.confirm(
      `¿Deseas anular la venta #${item.id_venta}? Las ${item.cantidad} unidades volverán al inventario.`
    );
    if (!confirmar) return;

    this.ventaService.anularVenta(item.id_venta).subscribe({
      next: (res) => {
        if (res.resultado === 'OK') {
          this.mostrarAlerta(res.mensaje || 'Venta anulada correctamente.', 'success');
          this.cargarVentas();
          this.cargarProductos();
        } else {
          this.mostrarAlerta(res.mensaje || 'No se pudo anular la venta.', 'danger');
        }
      },
      error: () => {
        this.mostrarAlerta('Error de conexión al intentar anular la venta.', 'danger');
      },
    });
  }

  limpiarFormulario(): void {
    this.ventaForm = this.inicializarVenta();
    this.textoCliente = '';
    this.textoProducto = '';
    this.editando = false;
    this.cdr.detectChanges();
  }

  get ventasFiltradas(): Venta[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();
    if (!texto) return this.ventas;

    return this.ventas.filter(
      (v) =>
        v.cliente?.toLowerCase().includes(texto) ||
        v.nombre_producto?.toLowerCase().includes(texto) ||
        v.fecha_venta?.includes(texto) ||
        v.estado?.toLowerCase().includes(texto)
    );
  }

  get totalIngresos(): number {
    return this.ventasFiltradas
      .filter((item) => item.estado !== 'ANULADA')
      .reduce((acc, item) => acc + Number(item.total_pagado || 0), 0);
  }

  private mostrarAlerta(texto: string, tipo: 'success' | 'danger'): void {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
    this.cdr.detectChanges();

    setTimeout(() => {
      this.mensaje = '';
      this.tipoMensaje = '';
      this.cdr.detectChanges();
    }, 3500);
  }
}