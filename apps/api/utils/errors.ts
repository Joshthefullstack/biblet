import { IHttpStatus } from '../interfaces.js';

export class BaseError extends Error {
    status : IHttpStatus;
    metadata: Record<string, any>;

    constructor(
      message: string,
      metadata: Record<string, any> = {},
      status: IHttpStatus = 500,
    ) {
      super(message);
      this.name = 'BaseError';
      this.status = status;
      this.metadata = metadata;

      Error.captureStackTrace(this, this.constructor);
    }

    toJSON() {
      return {
        name: this.name,
        message: this.message,
        status: this.status,
        metadata: this.metadata,
        stack: this.stack
      };
    }
}


export class AuthenticationError extends BaseError {
  constructor(message = 'Authentication Error', metadata = {}){
    super(message, metadata, 401);
    this.name = 'Authentication Error';
  }
}

export class ValidationError extends BaseError {
  constructor(message = 'Validation Error', metadata = {}){
    super(message, metadata, 400);
    this.name = 'Validation Error';
  }
}

export class BadRequestError extends BaseError {
  constructor(message = 'BadRequestError', metadata = {}){
    super(message, metadata, 400)
    this.name = 'BadRequest Error';
  }
}

export class AuthorizationError extends BaseError {
  constructor(message = 'AuthorizationError', metadata = {}){
    super(message, metadata, 400)
    this.name = 'Authorization Error';
  }
}

export class NotFoundError extends BaseError {
  constructor(message = 'NotFoundError', metadata = {}){
    super(message, metadata, 404)
    this.name = 'NotFound Error';
  }
}

export class ConflictError extends BaseError {
  constructor(message = 'ConflictError', metadata = {}){
    super(message, metadata, 409);
    this.name = 'ConflictError'
  }
}

export class ForbiddenError extends BaseError {
  constructor(message = 'ForbiddenError', metadata = {}){
    super(message, metadata, 403)
    this.name = 'Forbidden Error';
  }
}

export class LockedError extends BaseError {
  constructor(message = 'LockedError', metadata = {}){
    super(message, metadata, 423)
    this.name = 'Locked Error';
  }
}


export class NotImplementedError extends BaseError {
  constructor(message = 'NotImplementedError', metadata: Record<string, any> = {}){
    super(message, metadata, 501)
  }
}

export class InternalServerError extends BaseError {
  constructor(message = 'Internal Server Error', metadata = {}){
    super(message, metadata, 500);
    this.name = 'InternalServerError'
  }
}

