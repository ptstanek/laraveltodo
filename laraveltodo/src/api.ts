import type TodoItemType from './types.ts';

const apiURL = 'http://localhost:8000/api';

export const api_getVersion = async () => {
  try {
    const response = await fetch(apiURL + '/version');
    if (!response.ok) {
      throw new Error(`Status: ${response.status}`);
    }
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

export const api_getTodos = async () => {
  try {
    const response = await fetch(apiURL + '/todos');
    if (!response.ok) {
      throw new Error(`Status: ${response.status}`);
    }
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

export const api_newTodo = async (itemTitle: string) => {
  try {
    const response = await fetch(apiURL + '/todos/new', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        title: itemTitle,
        completed: false,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text()
      throw new Error(`Request failed (${response.status}): ${errorBody}`)
    }
    return response
  } catch (error) {
    console.error(error)
  }
}

export const api_toggleCompleted = async (id: number) => {
  try {
    const response = await fetch(apiURL + '/todos/update/' + id, {
      method: 'PATCH',
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Request failed (${response.status}): ${errorBody}`);
    }
    return response;
  } catch (error) {
    console.error(error);
  }
}

export const api_deleteItem = async (id: number) => {
  try {
    const response = await fetch(apiURL + '/todos/delete/' + id, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Request failed (${response.status}): ${errorBody}`);
    }
    return response;
  } catch (error) {
    console.error(error);
  }
}
