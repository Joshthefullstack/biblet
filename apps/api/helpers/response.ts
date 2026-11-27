import type { Response } from 'express';
import type { IHttpStatus } from '../interfaces.js';
import type { Recoverable } from 'node:repl';


export const status = {
  success: 200,
  created: 201,
  nocontent: 204,
  badrequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notfound: 404,
  conflict: 409,
  unprocessable: 422,
  locked: 423,
  tooManyRequests: 429,
  error: 500,
  notImplemented: 501,
} as const;


export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}


export type IApiResponseMeta = Record<string, any>;

interface ApiResponsePropsNonArray<T> {
  data?: T;
  meta?: IApiResponseMeta;
  errors?: Record<string, unknown>;
}

type ApiResponsePropsArray<T extends any[]> = | 
{
    data: T;
    meta: IPagination & IApiResponseMeta;
    errors?: Record<string, unknown>;
} | 
{
    data: T;
    paginated: false;
    meta?: IApiResponseMeta;
    errors?: Record<string, unknown>;
}

type ApiResponseProps<T = any> = T extends any[] ? ApiResponsePropsArray<T> : ApiResponsePropsNonArray<T>;


export const sendResponse = <T>(
  res: Response,
  statusCode: IHttpStatus,
  message: string,
  props?: ApiResponseProps<T>
) => {
  const response = {
    status: statusCode,
    message,
    ...(props?.data ? { data: props.data } : {}),
    ...(props?.meta ? { meta: props.meta } : {}),
    ...(props?.errors ? { errors: props.errors } : {}),
  };

  return res.status(statusCode).json(response);
}


export const successResponse = <T>(
  res: Response,
  statusCode: IHttpStatus,
  message: string,
  props?: ApiResponseProps<T>
) => sendResponse(res, statusCode, message, props);


export const errorResponse = <T>(
  res: Response,
  statusCode: IHttpStatus,
  message: string,
  errors?: Record<string, unknown>,
) => sendResponse(res, statusCode, message, { errors  });


export const validationErrorResponse = (
  res: Response,
  errors?: Partial<
  Record<'body' | 'query' | 'params', Record<string, unknown>>
>) => sendResponse(res, status.badrequest, 'Validation Error', { errors });