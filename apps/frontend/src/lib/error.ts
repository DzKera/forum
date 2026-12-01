import { isAxiosError } from 'axios';

const readMessage = (data: unknown): string | null => {
  if (typeof data !== 'object' || data === null || !('message' in data)) return null;

  const { message } = data;
  if (typeof message === 'string') return message;
  if (Array.isArray(message)) {
    return message.filter((m): m is string => typeof m === 'string').join('. ');
  }
  return null;
};

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return 'Сервер недоступен. Проверьте соединение.';
    return readMessage(error.response.data) ?? `Ошибка запроса (${error.response.status})`;
  }
  if (error instanceof Error) return error.message;
  return 'Неизвестная ошибка';
}
