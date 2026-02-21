# AI Recipe Generator 🍳

A full-stack application that generates recipes based on available ingredients using AI.

## Tech Stack
- **Backend:** Spring Boot 3.3.2, Java 17, PostgreSQL
- **Frontend:** Angular 17, Angular Material

## Features
- 🥕 Enter available ingredients and get AI-generated recipes
- ⏱️ Filter by cooking time, difficulty, and calories
- ❤️ Save favorite recipes
- 🛒 Auto-generated shopping list for missing ingredients
- 📜 Recipe generation history

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL 15+
- Maven 3.8+

### Backend Setup
```bash
cd backend
# Configure database in src/main/resources/application.properties
mvn spring-boot:run
```
The API runs on http://localhost:8080

### Frontend Setup
```bash
cd frontend
npm install
ng serve
```
The app runs on http://localhost:4200

### Environment Configuration

#### Database
Create a PostgreSQL database:
```sql
CREATE DATABASE recipe_generator;
```

#### AI API
Set your OpenAI-compatible API key in `backend/src/main/resources/application.properties`:
```properties
ai.api.key=your-api-key
ai.api.url=https://api.openai.com/v1/chat/completions
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/recipes/generate | Generate recipes from ingredients |
| GET | /api/recipes | Get all recipes |
| GET | /api/recipes/{id} | Get recipe by ID |
| DELETE | /api/recipes/{id} | Delete recipe |
| GET | /api/favorites | Get favorite recipes |
| POST | /api/favorites/{recipeId} | Add to favorites |
| DELETE | /api/favorites/{recipeId} | Remove from favorites |
| GET | /api/shopping-list | Get shopping list |
| POST | /api/shopping-list | Add items to shopping list |
| DELETE | /api/shopping-list/{id} | Remove item |

## License
MIT
