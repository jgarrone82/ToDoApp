# To-Do App - How to Run

This project consists of an Angular Frontend and a C# ASP.NET Core Backend with SQLite.

## Prerequisites
- .NET 8 SDK or later
- Node.js and npm
- Angular CLI (`npm install -g @angular/cli`)

## Running the Backend
1. Navigate to `Backend/ToDoApi`.
2. Run `dotnet run`.
   - The API will be available at `https://localhost:5000`.
   - The database (`todo.db`) will be automatically created and seeded with 2 users:
     - **Admin**: `admin` / `admin123`
     - **User**: `user` / `user123`

## Running the Frontend
1. Navigate to `Frontend`.
2. Run `npm install` (first time only).
3. Run `npm start` or `ng serve`.
   - The app will be available at `http://localhost:4200`.

## Features
- **Login/Registration**: Secure access to your personal To-Do list.
- **To-Do Management**: Add, delete, and mark tasks as done.
- **Persistent Storage**: Data is saved in a local SQLite database.
