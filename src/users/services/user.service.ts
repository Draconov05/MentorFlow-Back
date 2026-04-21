import { Injectable, ConflictException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from "@back-users/dto/user.dto";
import { User, UserDocument } from "@back-users/entities/user.entity";
import { GenericResponse } from "@back-shared/interfaces";

@Injectable()
export class UsersService {
  public constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

  public async create(createUserDto: CreateUserDto): Promise<GenericResponse<any>> {
    const existingEmail = await this.userModel.findOne({ email: createUserDto.email }).exec();
    if (existingEmail) {
      throw new ConflictException('Já existe um usuário cadastrado com este e-mail.');
    }

    const existingCpf = await this.userModel.findOne({ cpf: createUserDto.cpf }).exec();
    if (existingCpf) {
      throw new ConflictException('Já existe um usuário cadastrado com este CPF.');
    }

    const { password, ...userData } = createUserDto;
    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    const createdUser = new this.userModel({ ...userData, passwordHash });

    const savedUser = await createdUser.save();
  
    return {
      success: true,
      message: 'Usuário criado com sucesso.',
      data: savedUser
    };
  }

  public async findAll(): Promise<GenericResponse<User[]>> {
    const users = await this.userModel.find().exec();
    return {
      success: true,
      message: 'Usuários encontrados com sucesso.',
      data: users
    };
  }

  public async findOne(user: Partial<User>): Promise<User> {
    return await this.userModel.findOne(user).exec();
  }
  
}