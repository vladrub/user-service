import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class UserNotFoundException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.UserNotFound],
      ErrorLevel.ERROR,
      CoreErrorCode.UserNotFound,
    );
  }
}
