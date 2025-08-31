import { Injectable } from '@nestjs/common';
import { ISession } from './session.types';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './session.entity';
import { Repository } from 'typeorm';
import { promises } from 'dns';

@Injectable()
export class SessionService {

   constructor(
          @InjectRepository(Course)
          private _sessionRepository: Repository<Course>,
  ) {}

    public async createSession(session: Course): Promise<string> {
        try {
           console.log(session.kursname, 'hit')
           const res = await this._sessionRepository.save(session)
           if(res) {
            return 'success'
           }
        } catch (error) {
            console.log(error, 'err')
            return 'failed to safe'
        }
    }
      public async findAll():Promise<Course[]> {
                return this._sessionRepository.find();
            }
}
