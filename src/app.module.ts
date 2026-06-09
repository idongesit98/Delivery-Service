import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {TypeOrmModule} from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DeliveryModule } from '@modules/delivery/delivery.module';
import {HealthModule} from "@common/health/health.module";
import configuration from "@common/config/configuration";
import {LoggerConfig, validationSchema} from "@common/config";
import { LoggerModule } from "nestjs-pino";


@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
        load: [configuration],
        validationSchema
      }),
      TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        useFactory: (configService: ConfigService)=> {
          const isProduction =
              configService.get<string>('NODE_ENV') === 'production';

          return {
            type: 'postgres',
            ...(isProduction
                ? {
                    url: configService.get<string>('database.url'),
                    ssl: {
                      rejectUnauthorized: false,
                    },
                }
                :{
                    host: configService.get<string>('database.host'),
                    port: configService.get<number>('database.port'),
                      username: configService.get<string>('database.username'),
                      password: configService.get<string>('database.password'),
                      database: configService.get<string>('database.name'),
                    }),
            autoLoadEntities: true,
            synchronize: !isProduction,
            migrations: [__dirname + '/database/migrations/**/*{.ts,.js}'],
            migrationsRun: true,
            logging: !isProduction,
          };
        },
        inject: [ConfigService],
      }),
      LoggerModule.forRoot(LoggerConfig('Delivery-Service')),
      HealthModule,
      DeliveryModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
