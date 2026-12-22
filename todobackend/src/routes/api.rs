use laravel::prelude::*;
use serde_json::json;
use crate::http::handlers::todo;

pub fn routes(route: &mut Router) {
    route.get("/todos", todo::index);
    route.post("/todos/new", todo::create);
    route.patch("/todos/update/{id}", todo::update);
    route.delete("/todos/delete/{id}", todo::delete);
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));
}
