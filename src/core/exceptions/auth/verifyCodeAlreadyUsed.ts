import { CoreException, ErrorLevel } from '../core.exception';
import { CoreErrorCode, ErrorMessage } from '../errorCodes';

export class VerifyCodeAlreadyUsedException extends CoreException {
  constructor() {
    super(
      ErrorMessage[CoreErrorCode.VerifyCodeAlreadyUsed],
      ErrorLevel.ERROR,
      CoreErrorCode.VerifyCodeAlreadyUsed,
    );
  }
}
