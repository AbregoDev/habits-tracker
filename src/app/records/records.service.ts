import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CreateRecordRequest {
  activity: string;
  quantity: number;
  eventTimestamp: string;
}

export interface TrackerRecord extends CreateRecordRequest {
  _id: string;
  registeredAt: string;
}

@Injectable({ providedIn: 'root' })
export class RecordsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/records`;

  getAll(): Observable<TrackerRecord[]> {
    return this.http.get<TrackerRecord[]>(this.baseUrl);
  }

  create(request: CreateRecordRequest): Observable<TrackerRecord> {
    return this.http.post<TrackerRecord>(this.baseUrl, request);
  }
}
