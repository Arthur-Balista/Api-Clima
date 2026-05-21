import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class ClimaService {

  constructor(private http: HttpClient) {}

  buscarClima(cidade: string) {

    const urlGeocoding =
      `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt&format=json`;

    return this.http.get<any>(urlGeocoding).pipe(

      switchMap((dadosCidade) => {

        const latitude = dadosCidade.results[0].latitude;
        const longitude = dadosCidade.results[0].longitude;

        const urlClima =
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        return this.http.get<any>(urlClima);

      })

    );

  }

}