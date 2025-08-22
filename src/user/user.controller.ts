import { Body, Controller, Post,HttpException,HttpStatus,Get,Request,Redirect } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from 'src/auth/decorators/public.decorators';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService){}

    @Public()
    @Post('register')
    async register(@Body() userDto:CreateUserDto){
        try{
            return await this.userService.create(userDto);
        }catch(err){
            throw new HttpException(err,HttpStatus.BAD_REQUEST);
        }
    }
    
    @Get('info')
    @Redirect('/api/auth/profile',302) //http状态码---Get请求 301永久重定向 302临时重定向
    async info() {
        return;
    }

    @Public()
    @Post('login')
    @Redirect('/api/auth/login',307)
    async login() {  //http状态码---Get请求 308永久重定向 307临时重定向
        return;
    }
}
