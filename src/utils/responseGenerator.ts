import { NextResponse } from "next/server";

export type HttpStatusCode = 200 | 201 | 202 | 203 | 400 | 403 | 404 | 500;
export type Error = "INVALID_REQUEST" | "VALUE_NOT_FOUND";

export type SendResponse = (params: {
  status?: HttpStatusCode;
  message?: string;
  error?: Error;
  data?: any;
}) => void;

export const sendResponse: SendResponse = (params) => {
  const { status, ...rest } = params || {};

  return NextResponse.json(rest, {
    status: status || rest?.error ? 400 : 200,
  });
};
