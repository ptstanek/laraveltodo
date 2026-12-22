use crate::models::Todo;
use laravel::axum::{http::StatusCode, Json};
use serde_json::{json, Value};
use laravel::model::{create, update};
use laravel::prelude::*;

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct NewTodo {
    #[validate(required, max_length(255), unique(Todo::title))]
    title: String,
    completed: bool,
}

pub async fn index() -> laravel::Result<Json<Vec<Todo>>> {
    let todos = Todo::all().await?;

    Ok(Json(todos))
}

pub async fn create(Valid(input): Valid<NewTodo>) -> laravel::Result<Json<Todo>> {
    let todo = create!(Todo { ..input }).await?;
    //.map_err(|_| StatusCode::INTERNAL_SERVER_ERROR);
    
    Ok(Json(todo))
}

pub async fn update(Params(id): Params<u64>) -> laravel::Result<Json<Value>> {
    let mut todo = Todo::query()
                .filter(Todo::id.eq(id))
                .first_or_fail()
                .await?;

    let updatedTodo = update!(todo { completed: !todo.completed }).await?;

    Ok(Json(json!({"message": "toggled"})))
}

pub async fn delete(Params(id): Params<u64>) -> laravel::Result<Json<Value>> {
    let mut todo = Todo::query()
                .filter(Todo::id.eq(id))
                .first_or_fail()
                .await?;
    
    todo.delete().await?;

    Ok(Json(json!({"message": "deleted"})))
}