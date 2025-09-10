import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class VerifyCodeCheckLimitExceededException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.VerifyCodeCheckLimitExceeded],
      ErrorLevel.ERROR,
      CoreErrorCode.VerifyCodeCheckLimitExceeded,
    );
  }
}
