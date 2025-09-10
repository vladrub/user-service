import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class PhoneIsIncorrectException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.PhoneIsIncorrect],
      ErrorLevel.ERROR,
      CoreErrorCode.PhoneIsIncorrect,
    );
  }
}
