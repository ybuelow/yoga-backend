import { Body, Controller, Get, Post } from '@nestjs/common';
import { IRegister } from './participants.types';
import { Participant } from './participants.entity';
import { ParticipantsService } from './participants.service';

@Controller('participants')
export class ParticipantsController {

    constructor(private _participantService: ParticipantsService){}

    @Post()
    public async registertoSession(@Body() register: Participant): Promise<{status: string, info: Participant | undefined}> {
        try {
           const res = await this._participantService.createSignup(register);
           if(res){
            return {status: 'successfully registerd for course', info: res};
           }
        } catch (error) {
            return {status: 'failure', info: undefined};

        }
    }

    @Get()
    public async getAll():Promise<Participant[]> {
        try {
            return await this._participantService.findAll();
        } catch (error) {
            console.log(error)
        }
    }

    @Post('/signoff')
     public async unregister(@Body() register: Participant): Promise<{status: string, isdeletd: boolean}> {
        try {
           const res = await this._participantService.signOff(register);
           console.log(res)
           if(res){
            return {status: 'successfully unregistered for course', isdeletd: true};
           }
        } catch (error) {
            return {status: 'failure', isdeletd: false};

        }
    }
}
