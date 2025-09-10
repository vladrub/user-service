import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class TimeToSendVerifyCodeAgainDidNotComeException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.TimeToSendVerifyCodeAgainDidNotCome],
      ErrorLevel.ERROR,
      CoreErrorCode.TimeToSendVerifyCodeAgainDidNotCome,
    );
  }
}
