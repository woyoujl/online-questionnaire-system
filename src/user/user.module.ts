import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User,UserSchema} from './schemas/user.schema'
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from '../auth/constants'; 

@Module({
  imports:[
    MongooseModule.forFeature([{name:User.name,schema:UserSchema}]),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  exports: [UserService],
  providers: [UserService],
  controllers: [UserController]
})
export class UserModule {}

