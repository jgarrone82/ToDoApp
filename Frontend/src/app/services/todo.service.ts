import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ToDoItem {
    id: number;
    title: string;
    isDone: boolean;
    userId: number;
}

@Injectable({
    providedIn: 'root'
})
export class ToDoService {
    private apiUrl = 'http://localhost:5000/api/todo'; // Using HTTP for reliable testing

    constructor(private http: HttpClient) { }

    getToDos(userId: number): Observable<ToDoItem[]> {
        return this.http.get<ToDoItem[]>(`${this.apiUrl}/${userId}`);
    }

    addToDo(toDo: Partial<ToDoItem>): Observable<ToDoItem> {
        return this.http.post<ToDoItem>(this.apiUrl, toDo);
    }

    markDone(id: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, {});
    }

    deleteToDo(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
