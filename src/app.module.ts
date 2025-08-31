import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user/user.controller';
import { UserModule } from './user/user.module';
import ormConfig from './ormconfig';
import { UserService } from './user/user.service';
import { User } from './user/user.entity';
import { SessionService } from './session/session.service';
import { SessionController } from './session/session.controller';
import { SessionModule } from './session/session.module';
import { Course } from './session/session.entity';
import { ParticipantsController } from './participants/participants.controller';
import { ParticipantsService } from './participants/participants.service';
import { Participant } from './participants/participants.entity';
import { EmailModule } from './email/email.module';


@Module({
    imports: [TypeOrmModule.forRoot(ormConfig), UserModule, TypeOrmModule.forFeature([User]), SessionModule, TypeOrmModule.forFeature([Course]), TypeOrmModule.forFeature([Participant]), EmailModule, EmailModule]
    providers: [UserService, SessionService, ParticipantsService],
    controllers: [UserController, SessionController, ParticipantsController]
})
export class AppModule {}
