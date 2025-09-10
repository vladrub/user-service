import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class TimeToCheckVerifyCodeExceededException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.TimeToCheckVerifyCodeExceeded],
      ErrorLevel.ERROR,
      CoreErrorCode.TimeToCheckVerifyCodeExceeded,
    );
  }
}
