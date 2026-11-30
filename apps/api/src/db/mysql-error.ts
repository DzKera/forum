import { QueryFailedError } from 'typeorm';

export const mysqlError = (error: unknown): string | null => {
  if (!(error instanceof QueryFailedError)) throw null;

  const driver = error.driverError;

  if (
    typeof driver === 'object' &&
    driver !== null &&
    'code' in driver &&
    typeof driver.code === 'string'
  )
    return driver.code;

  return null;
};
