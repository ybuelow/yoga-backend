import { Injectable, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { UserType } from './user.types';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService implements OnModuleInit{
    constructor(
        @InjectRepository(User)
        private _userRepository: Repository<User>,
        // private readonly _jwtService: JwtService, //TODO: 
) {}

        async onModuleInit(): Promise<void> {
        }
        public async findAll():Promise<User[]> {
            return this._userRepository.find();
        }

        public async login(user: UserType): Promise<{ message: string; status: string; }> {
            try {
                const res = await this._userRepository.find({
                    where: {
                        username: user.username,
                        password: user.password,
            }})
                if(res.length != 1){
                    throw new UnauthorizedException('Invalid credentials');
                }
                return { message: 'Login successful', status: 'Authorized' };
            } catch (error) {

                return { message: 'Login not successfull', status: 'Unauthorized' };
            }
        }
}
