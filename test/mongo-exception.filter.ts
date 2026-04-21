import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { Error as MongooseError, mongo } from 'mongoose';

// O filtro intercepta tanto erros nativos do Mongoose (Schema/Validação/Cast) quanto erros do MongoDB Driver (Duplicação)
@Catch(MongooseError, mongo.MongoServerError)
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: MongooseError | mongo.MongoServerError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Erro interno no banco de dados';

    if (exception instanceof MongooseError.CastError) {
      status = HttpStatus.BAD_REQUEST;
      message = `ID malformatado: o valor '${exception.value}' não é um formato de ID válido.`;
    } else if (exception instanceof MongooseError.ValidationError) {
      status = HttpStatus.BAD_REQUEST;
      message = Object.values(exception.errors)
        .map((err) => err.message)
        .join(', ');
    } else if (exception instanceof mongo.MongoServerError && exception.code === 11000) {
      status = HttpStatus.CONFLICT;
      message = 'Conflito: Já existe um registro com esses dados (chave duplicada).';
    }

    response.status(status).json({
      statusCode: status,
      message,
      error: exception.name,
    });
  }
}