import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserType } from './user.types';

@Controller('user')
export class UserController {
    constructor(private _userService: UserService) {}


    @Post()
        async login(@Body() user: UserType):Promise<{ message: string; status: string; }> {
        const res = await this._userService.login(user);
        return res
    }
}
