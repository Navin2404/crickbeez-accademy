export interface HttpError extends Error {
  errno?: string;
  errorCode?: string;
  path?: string;
  syscall?: string;
  stack?: string;
}