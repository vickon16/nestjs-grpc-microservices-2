import { CreateTodoRequest, Todo } from '@app/common';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class TodoService implements OnModuleInit {
  private readonly todos: Todo[] = [];

  onModuleInit() {
    // Initialize with some dummy data
    for (let i = 0; i < 3; i++) {
      this.todos.push({
        id: randomUUID(),
        description: `Sample Todo ${i + 1}`,
        isDone: i % 2 === 0,
      });
    }
  }

  async createTodo(request: CreateTodoRequest) {
    const todo: Todo = {
      id: randomUUID(),
      ...request,
    };

    await new Promise((resolve) => setTimeout(resolve, 1000));
    this.todos.push(todo);

    return todo;
  }

  async getAllTodos() {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return { todos: this.todos };
  }
}
