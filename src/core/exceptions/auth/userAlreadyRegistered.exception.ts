import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class UserAlreadyRegisteredException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.UserAlreadyRegistered],
      ErrorLevel.ERROR,
      CoreErrorCode.UserAlreadyRegistered,
    );
  }
}
