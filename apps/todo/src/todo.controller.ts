import {
  CreateTodoRequest,
  Todo,
  Todos,
  TodoServiceController,
  TodoServiceControllerMethods,
} from '@app/common';
import { Controller } from '@nestjs/common';
import { TodoService } from './todo.service';

@Controller()
@TodoServiceControllerMethods()
export class TodoController implements TodoServiceController {
  constructor(private readonly todoService: TodoService) {}

  async createTodo(request: CreateTodoRequest): Promise<Todo> {
    return await this.todoService.createTodo(request);
  }

  async getAllTodos(): Promise<Todos> {
    return await this.todoService.getAllTodos();
  }
}
