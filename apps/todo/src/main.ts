import { NestFactory } from '@nestjs/core';
import { TodoModule } from './todo.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { todoProtoPackage, TODO_PACKAGE_NAME } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    TodoModule,
    {
      transport: Transport.GRPC,
      options: {
        package: TODO_PACKAGE_NAME,
        protoPath: todoProtoPackage.protoPath,
      },
    },
  );

  await app.listen();
}
void bootstrap();
