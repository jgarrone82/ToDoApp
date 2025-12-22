import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToDoService, ToDoItem } from '../../services/todo.service';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="todo-container">
      <header>
        <h1>My To-Dos</h1>
        <div class="user-info">
          <span>Welcome, {{ currentUser?.username }}</span>
          <button (click)="onLogout()" class="btn-logout">Logout</button>
        </div>
      </header>

      <div class="add-todo">
        <input type="text" [(ngModel)]="newToDoTitle" placeholder="Add a new task..." (keyup.enter)="onAddToDo()">
        <button (click)="onAddToDo()" class="btn-add">Add</button>
      </div>

      <table class="todo-table">
        <thead>
          <tr>
            <th>Status</th>
            <th>Task</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let todo of todos" [class.done]="todo.isDone">
            <td>
              <input type="checkbox" [checked]="todo.isDone" (change)="onMarkDone(todo)" [disabled]="todo.isDone">
            </td>
            <td>{{ todo.title }}</td>
            <td>
              <button (click)="onDelete(todo.id)" class="btn-delete">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
    styles: [`
    .todo-container { max-width: 800px; margin: 2rem auto; padding: 1rem; }
    header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .user-info { display: flex; align-items: center; gap: 1rem; }
    .add-todo { display: flex; gap: 1rem; margin-bottom: 2rem; }
    .add-todo input { flex: 1; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; }
    .todo-table { width: 100%; border-collapse: collapse; }
    .todo-table th, .todo-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .done td { text-decoration: line-through; color: #888; }
    .btn-logout { padding: 0.5rem 1rem; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .btn-add { padding: 0.75rem 1.5rem; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .btn-delete { padding: 0.4rem 0.8rem; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer; }
    button:hover { opacity: 0.9; }
  `]
})
export class ToDoListComponent implements OnInit {
    todos: ToDoItem[] = [];
    newToDoTitle = '';
    currentUser: any;

    constructor(
        private todoService: ToDoService,
        private authService: AuthService,
        private router: Router
    ) { }

    ngOnInit() {
        this.currentUser = this.authService.currentUser;
        if (!this.currentUser) {
            this.router.navigate(['/login']);
            return;
        }
        this.loadToDos();
    }

    loadToDos() {
        this.todoService.getToDos(this.currentUser.id).subscribe(todos => {
            this.todos = todos;
        });
    }

    onAddToDo() {
        if (!this.newToDoTitle.trim()) return;
        this.todoService.addToDo({
            title: this.newToDoTitle,
            isDone: false,
            userId: this.currentUser.id
        }).subscribe(() => {
            this.newToDoTitle = '';
            this.loadToDos();
        });
    }

    onMarkDone(todo: ToDoItem) {
        this.todoService.markDone(todo.id).subscribe(() => {
            this.loadToDos();
        });
    }

    onDelete(id: number) {
        this.todoService.deleteToDo(id).subscribe(() => {
            this.loadToDos();
        });
    }

    onLogout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
