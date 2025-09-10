export default abstract class LoggerService {
  abstract log(message: string, context?: string): void;
  abstract info(message: string, context?: string): void;
  abstract warn(message: string, context?: string): void;
  abstract debug(message: string, context?: string): void;
}
