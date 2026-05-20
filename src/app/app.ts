import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  productos: Producto[] = [
    { id: 1, nombre: 'Tornillo 3/8', precio: 10, categoria: 'Ferreteria' },
    { id: 2, nombre: 'Pinzas Electricista', precio: 200, categoria: 'Ferreteria' },
    { id: 5, nombre: 'Martillo Trupper', precio: 150, categoria: 'Ferreteria' },
    { id: 6, nombre: 'Clavos', precio: 5, categoria: 'Ferreteria' },
    { id: 25, nombre: 'Sierra Electrica', precio: 1500, categoria: 'Ferreteria' }
  ];

  categorias: string[] = ['Bebidas', 'Ferreteria', 'Abarrotes', 'Electronica'];

  productoActual: Producto = { id: 0, nombre: '', precio: 0, categoria: this.categorias[0] };
  editando: boolean = false;

  guardarProducto(): void {
    // Validaciones
    if (this.productoActual.nombre.trim().length < 3) {
      alert('El nombre debe tener una longitud mínima de 3 letras.');
      return;
    }
    if (this.productoActual.precio <= 0) {
      alert('El precio debe ser mayor que 0.');
      return;
    }

    if (this.editando) {
      // Lógica de Edición
      const index = this.productos.findIndex(p => p.id === this.productoActual.id);
      if (index !== -1) {
        this.productos[index] = { ...this.productoActual };
        
        // ---> NUEVO MENSAJE DE EDICIÓN EXITOSA <---
        alert(`El producto "${this.productoActual.nombre}" ha sido editado correctamente.`);
      }
    } else {
      // Lógica de Agregar
      const nuevoId = this.productos.length > 0 
        ? Math.max(...this.productos.map(p => p.id)) + 1 
        : 1;
      this.productos.push({ ...this.productoActual, id: nuevoId });
    }
    
    this.limpiarFormulario();
  }

  seleccionarProducto(producto: Producto): void {
    this.productoActual = { ...producto };
    this.editando = true;
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  eliminarProducto(producto: Producto): void {
    const confirmacion = window.confirm(`Esta seguro de eliminar ${producto.nombre}?`);
    if (confirmacion) {
      this.productos = this.productos.filter(p => p.id !== producto.id);
    }
  }

  limpiarFormulario(): void {
    this.productoActual = { id: 0, nombre: '', precio: 0, categoria: this.categorias[0] };
    this.editando = false;
  }
}