import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Categoria, Producto } from '../../../models/producto.model';
import { InventarioService } from '../../../services/inventario.service';

/**
 * Componente del módulo de Inventario para Minimercado Las Dos Palmas.
 * Permite listar, filtrar, registrar, editar y eliminar productos del catálogo.
 */
@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './inventario.css',
  templateUrl: './inventario.html',
})
export class Inventario implements OnInit {
  private readonly inventarioService = inject(InventarioService);
  private readonly cdr = inject(ChangeDetectorRef);

  // Listados de productos y categorías
  productos: Producto[] = [];
  categorias: Categoria[] = [];

  // Filtro de búsqueda en tiempo real
  terminoBusqueda = '';

  // Estado del formulario y bandera de modo edición
  productoForm: Producto = this.inicializarProducto();
  editando = false;

  // Estado visual de carga y alertas
  cargando = false;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
  }

  private inicializarProducto(): Producto {
    return {
      nombre_producto: '',
      precio: 0,
      stock: 0,
      id_categoria: 0,
    };
  }

  cargarProductos(): void {
    this.cargando = true;
    this.inventarioService.obtenerProductos().subscribe({
      next: (respuesta) => {
        this.productos = Array.isArray(respuesta) ? respuesta : [];
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargando = false;
        this.mostrarAlerta('Error al cargar los productos del inventario.', 'danger');
        this.cdr.detectChanges();
      },
    });
  }

  cargarCategorias(): void {
    this.inventarioService.obtenerCategorias().subscribe({
      next: (respuesta) => {
        this.categorias = Array.isArray(respuesta) ? respuesta : [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.mostrarAlerta('No se pudieron cargar las categorías.', 'danger');
        this.cdr.detectChanges();
      },
    });
  }

  guardarProducto(): void {
    if (!this.productoForm.nombre_producto.trim()) {
      this.mostrarAlerta('Por favor ingresa el nombre del producto.', 'danger');
      return;
    }

    if (this.productoForm.precio <= 0) {
      this.mostrarAlerta('El precio del producto debe ser mayor a 0.', 'danger');
      return;
    }

    if (this.productoForm.stock < 0) {
      this.mostrarAlerta('El stock no puede ser un valor negativo.', 'danger');
      return;
    }

    if (!this.editando && (!this.productoForm.id_categoria || this.productoForm.id_categoria === 0)) {
      this.mostrarAlerta('Selecciona una categoría para el producto.', 'danger');
      return;
    }

    if (this.editando && this.productoForm.id_producto) {
      this.inventarioService
        .editarProducto(this.productoForm.id_producto, this.productoForm)
        .subscribe({
          next: (res) => {
            this.mostrarAlerta(res.mensaje || 'Producto actualizado correctamente.', 'success');
            this.limpiarFormulario();
            this.cargarProductos();
          },
          error: () => {
            this.mostrarAlerta('Ocurrió un error al actualizar el producto.', 'danger');
          },
        });
    } else {
      this.inventarioService.insertarProducto(this.productoForm).subscribe({
        next: (res) => {
          this.mostrarAlerta(res.mensaje || 'Producto registrado correctamente.', 'success');
          this.limpiarFormulario();
          this.cargarProductos();
        },
        error: () => {
          this.mostrarAlerta('Ocurrió un error al registrar el producto.', 'danger');
        },
      });
    }
  }

  seleccionarParaEditar(item: Producto): void {
    this.productoForm = {
      id_producto: item.id_producto,
      nombre_producto: item.nombre_producto,
      precio: Number(item.precio),
      stock: Number(item.stock),
      id_categoria: Number(item.id_categoria || 0),
      nombre_categoria: item.nombre_categoria,
    };
    this.editando = true;
    this.cdr.detectChanges();
  }

  eliminarProducto(id?: number): void {
    if (!id) {
      return;
    }

    const confirmar = window.confirm('¿Estás seguro de eliminar este producto del inventario?');
    if (!confirmar) {
      return;
    }

    this.inventarioService.eliminarProducto(id).subscribe({
      next: (res) => {
        this.mostrarAlerta(res.mensaje || 'Producto eliminado correctamente.', 'success');
        this.cargarProductos();
      },
      error: () => {
        this.mostrarAlerta('No se pudo eliminar el producto.', 'danger');
      },
    });
  }

  limpiarFormulario(): void {
    this.productoForm = this.inicializarProducto();
    this.editando = false;
    this.cdr.detectChanges();
  }

  get productosFiltrados(): Producto[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();
    if (!texto) {
      return this.productos;
    }

    return this.productos.filter(
      (prod) =>
        prod.nombre_producto?.toLowerCase().includes(texto) ||
        prod.nombre_categoria?.toLowerCase().includes(texto)
    );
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


