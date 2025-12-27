import {
  CreateTodoRequest,
  TODO_PACKAGE_NAME,
  TODO_SERVICE_NAME,
  TodoServiceClient,
} from '@app/common';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';

@Injectable()
export class AppService implements OnModuleInit {
  private todoServiceClient: TodoServiceClient;

  constructor(@Inject(TODO_PACKAGE_NAME) private clientGrpc: ClientGrpc) {}

  onModuleInit() {
    this.todoServiceClient =
      this.clientGrpc.getService<TodoServiceClient>(TODO_SERVICE_NAME);
  }

  async getTodos() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return this.todoServiceClient.getAllTodos({});
  }

  async createTodo(createTodoDto: CreateTodoRequest) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return this.todoServiceClient.createTodo(createTodoDto);
  }
}
