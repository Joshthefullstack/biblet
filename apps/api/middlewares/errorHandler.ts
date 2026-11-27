import {  ErrorRequestHandler,  Response } from 'express';
import { errorResponse } from '../helpers/response.js';
import { BaseError } from '../utils/errors.js';
import { DatabaseError, ForeignKeyConstraintError, UniqueConstraintError, ValidationError } from 'sequelize';
import { IHttpStatus } from '../interfaces.js';


export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500
  const errorMessage = err.message || 'Internal Server Error';

  const errorStack = err instanceof Error ? err.stack : 'No stack trace available';

  if(process.env.NODE_ENV === 'development'){
    console.log('Before sending fallback error ', {
      err
    })
  }

  if(err instanceof BaseError){
    errorResponse(res, err.status, err.message, {
      ...err.metadata,
      ...
      {
        stack: err
        .stack!.split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
      }
    });
    return;
  }

  // if(handleSequelizeError(err, res)) return;

  errorResponse(res, statusCode, errorMessage, {...{stack: err.stack}})
}


function handleSequelizeError(err: any, res: Response): boolean {
  let status: IHttpStatus = 500;
  let message = 'Internal Server Error';
  let details = {};
  let isHandled = false;

  console.log('Error', err);

  if(err instanceof ValidationError){
    status = 400;
    message = 'Validation Error';

    details = err.errors.map((e) => ({
      message: e.message,
      path:e.path,
      value: e.value,
    }));

    isHandled = true;
  } else if(err instanceof UniqueConstraintError){
    status = 409;
    message = 'Unique Constraint Error';

    details = err.errors.map((e) => ({
      message: e.message,
      path: e.path,
      value: e.value
    }));

    isHandled = true;
  } else if(err instanceof ForeignKeyConstraintError){
    status = 400;
    message = 'Foreign key constraint error';
    details = { table: err.table, constraint: err.message };

    isHandled = true;
  } else if(err instanceof DatabaseError){
    message = 'Database error occured';
    console.error(err);
    isHandled = true;
  }

  if(isHandled){
    errorResponse(res, status, message, {
      details
    })
  }

  return isHandled;
}