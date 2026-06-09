import {Controller, Get} from '@nestjs/common';
import {HealthCheck, HealthCheckService, TypeOrmHealthIndicator} from "@nestjs/terminus";
import {MessagePattern} from "@nestjs/microservices";

@Controller('health')
export class HealthController {
    constructor(private health: HealthCheckService, private db: TypeOrmHealthIndicator) {}

    @Get()
    @HealthCheck()
    check(){
        return this.health.check([
            () => this.db.pingCheck('database', { timeout: 5000 }),
        ])
    }

    @MessagePattern({cmd: 'health'})
    healthCheck(){
        return {status: 'ok', service: 'delivery-service'};
    }
}
