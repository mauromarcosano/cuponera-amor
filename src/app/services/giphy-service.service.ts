import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GiphyServiceService {
  private apiKey = 'rVcn0cjLmfZJImodSuYEykhdBjF9mamn';
  private apiUrl = 'https://api.giphy.com/v1/gifs/search';
  private fallbackGif = 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif';

  constructor(private http: HttpClient) {}

  getRandomGif(query: string, ratingLevel: string = 'g'): Observable<string> {
    const randomOffset = Math.floor(Math.random() * 40);

    const params = {
      api_key: this.apiKey,
      q: query,
      limit: '10',
      offset: randomOffset.toString(),
      rating: ratingLevel,
      lang: 'es'
    };

    return this.http.get<any>(this.apiUrl, { params }).pipe(
      map(response => {
        const data = response?.data;
        if (data && data.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.length);
          return data[randomIndex]?.images?.original?.url || this.fallbackGif;
        }
        return this.fallbackGif;
      }),
      catchError(() => of(this.fallbackGif))
    );
  }
}
