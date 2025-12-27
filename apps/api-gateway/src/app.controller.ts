import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateTodoRequest } from '@app/common';

@Controller('todos')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getTodos() {
    return this.appService.getTodos();
  }

  @Post()
  createTodo(@Body() createTodoDto: CreateTodoRequest) {
    return this.appService.createTodo(createTodoDto);
  }
}
