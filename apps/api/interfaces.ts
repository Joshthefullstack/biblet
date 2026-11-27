import {status}  from './helpers/response.js';


export type IHttpStatus = (typeof status)[keyof typeof status];