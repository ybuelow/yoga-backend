import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Participant } from './participants.entity';
import { DeleteResult, Repository } from 'typeorm';

@Injectable()
export class ParticipantsService {

    constructor(
        @InjectRepository(Participant)
        private _participanRepository: Repository<Participant>
        ){}

    public async createSignup(newSignup: Participant):Promise<Participant> {
        try {
            const res = await this._participanRepository.save(newSignup);
            return res
        } catch (error) {
            console.log(error)
        }
    }

    public async signOff(newSignup: Participant):Promise<DeleteResult> {
        try {
            console.log(newSignup)
            const res = await this._participanRepository.delete(newSignup);
            return res
        } catch (error) {
            console.log(error)
        }
    }

    public async findAll():Promise<Participant[]>{
        try {
            const res = await this._participanRepository.find();
            console.log('res', res);
            return res;
        } catch (error) {
            console.log(error)
        }
    }

}
