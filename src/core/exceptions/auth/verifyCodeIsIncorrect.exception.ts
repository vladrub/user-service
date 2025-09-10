import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class VerifyCodeIsIncorrectException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.VerifyCodeIsIncorrect],
      ErrorLevel.ERROR,
      CoreErrorCode.VerifyCodeIsIncorrect,
    );
  }
}
