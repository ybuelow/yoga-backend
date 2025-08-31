import { Body, Controller, Get, Post } from '@nestjs/common';
import { SessionService } from './session.service';
import { Course } from './session.entity';

@Controller('session')
export class SessionController {
    constructor(private _sessionService: SessionService) {}

    @Post()
    public async createSession(@Body() session: Course) {
        console.log('okay')
        try {
            const res = await this._sessionService.createSession(session);
            return res
        } catch (error) {
            console.log(error)
            return 'faoled to safe'
        }
    }

    @Get()
    public async getAll():Promise<Course[]>{
        return await this._sessionService.findAll();
    }
}
