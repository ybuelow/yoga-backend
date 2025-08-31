import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './session.entity';
import { SessionService } from './session.service';

@Module({
    imports: [TypeOrmModule.forFeature([Course])],
    providers: [SessionService]
})
export class SessionModule {}
