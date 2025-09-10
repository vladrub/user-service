import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class VerifyCodeSendingLimitExceededException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.VerifyCodeSendingLimitExceeded],
      ErrorLevel.ERROR,
      CoreErrorCode.VerifyCodeSendingLimitExceeded,
    );
  }
}
