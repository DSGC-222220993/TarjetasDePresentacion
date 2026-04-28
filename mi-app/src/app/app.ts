import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TarjetaComponent } from './tarjeta/tarjeta'; // Importamos tu componente

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TarjetaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit, OnDestroy {
  personajes: Personaje[] = [];
  showModal = false;
  nuevoNombre = '';
  nuevaEdad: number | null = null;
  nuevaEspecie = '';
  nuevaImagenUrl = '';

  private storageListener = (event: StorageEvent) => {
    if (event.key === this.storageKey) {
      this.loadPersonajes();
    }
  };

  ngOnInit() {
    this.loadPersonajes();
    window.addEventListener('storage', this.storageListener);
  }

  ngOnDestroy() {
    window.removeEventListener('storage', this.storageListener);
  }

  private get storageKey(): string {
    return 'tarjetas-personajes';
  }

  private defaultPersonajes(): Personaje[] {
    return [
      {
        id: 'draculaura',
        nombre: 'Draculaura',
        edad: 1600,
        especie: 'Vampiro',
        imagenUrl: 'imagenes/draculaura.jpg',
      },
      {
        id: 'scarah',
        nombre: 'Scarah',
        edad: 15,
        especie: 'Banshee',
        imagenUrl: 'imagenes/scarah.jpg',
      },
      {
        id: 'lagoona',
        nombre: 'Lagoona Blue',
        edad: 16,
        especie: 'Monstruo Marino',
        imagenUrl: 'imagenes/lagoona.jpg',
      },
      {
        id: 'cleo',
        nombre: 'Cleo de Nile',
        edad: 5842,
        especie: 'Momia',
        imagenUrl: 'imagenes/cleo.jpg',
      },
    ];
  }

  private loadPersonajes() {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      this.personajes = this.defaultPersonajes();
      this.savePersonajes();
      return;
    }

    try {
      const parsed = JSON.parse(raw) as Personaje[];
      this.personajes = Array.isArray(parsed) ? parsed : this.defaultPersonajes();
    } catch {
      this.personajes = this.defaultPersonajes();
      this.savePersonajes();
    }
  }

  private savePersonajes() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.personajes));
  }

  openModal() {
    this.resetForm();
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  guardarPersonaje() {
    if (!this.nuevoNombre.trim() || !this.nuevaEspecie.trim() || !this.nuevaImagenUrl.trim() || this.nuevaEdad === null) {
      return;
    }

    this.personajes = [
      ...this.personajes,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        nombre: this.nuevoNombre.trim(),
        edad: this.nuevaEdad,
        especie: this.nuevaEspecie.trim(),
        imagenUrl: this.nuevaImagenUrl.trim(),
      },
    ];

    this.savePersonajes();
    this.showModal = false;
  }

  private resetForm() {
    this.nuevoNombre = '';
    this.nuevaEdad = null;
    this.nuevaEspecie = '';
    this.nuevaImagenUrl = '';
  }
}

interface Personaje {
  id: string;
  nombre: string;
  edad: number;
  especie: string;
  imagenUrl: string;
}
