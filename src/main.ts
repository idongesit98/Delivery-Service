import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { Logger } from 'nestjs-pino'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [
          process.env.RABBITMQ_URL ?? 'amqp://admin:admin@notify-rabbitmq:5672'
      ],
      queue: 'delivery_queue',
      queueOptions: {
        durable: true,
        arguments: {
          'x-dead-letter-exchange': 'delivery.dlx',
          'x-dead-letter-exchange-url': 'delivery.dlx',
        }
      },
      noAck: false,
      prefetchCount: 10,
    },
  })

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port: 4006
    },
  });

  app.useLogger(app.get(Logger))

  await app.startAllMicroservices();
  console.log('TCP Microservice listening on port 4006');
  await app.listen(process.env.PORT ?? 3006);
  console.log('Delivery service is running on port 4006');
}
void bootstrap();
