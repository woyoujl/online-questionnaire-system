import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {User} from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';

@Injectable()
export class UserService {
    // 依赖注入
    constructor(
        @InjectModel(User.name) private readonly userModel,
        private readonly jwtService: JwtService
    ){}

    async create(userData:CreateUserDto){
        const createdUser = new this.userModel(userData);
        return await createdUser.save();
    }

    async findOne(username:string,password:string){
        return await this.userModel.findOne({username,password});
    }

    async login(userData: CreateUserDto) {
        const { username, password } = userData;
        const user = await this.findOne(username, password);

        if (!user) {
            throw new UnauthorizedException('用户名或密码错误');
        }

        const { password: p, ...userInfo } = user.toObject();
        
        return {
            token: this.jwtService.sign(userInfo),
            username: userInfo.username,
            nickname: userInfo.nickname || userInfo.username,
        };
    }
}
