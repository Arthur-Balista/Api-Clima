import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClimaService } from '../../servicos/clima';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})

export class Inicio {

  clima: any;

  nomeCidade = '';

  constructor(
    private climaService: ClimaService,
    private cdr: ChangeDetectorRef
  ) {}

  buscar(cidade: string) {

    if (!cidade.trim()) {
      return;
    }

    this.nomeCidade = cidade;

    this.climaService.buscarClima(cidade)
      .subscribe({

        next: (resposta) => {

          this.clima = resposta.current_weather;

          
          this.cdr.detectChanges();

        },

        error: () => {

          alert('Cidade não encontrada');

        }

      });

  }

}