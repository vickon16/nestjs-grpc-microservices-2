import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TODO_PACKAGE_NAME, todoProtoPackage } from '@app/common';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: TODO_PACKAGE_NAME,
        transport: Transport.GRPC,
        options: {
          package: TODO_PACKAGE_NAME,
          protoPath: todoProtoPackage.protoPath,
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
