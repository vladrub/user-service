export enum CoreErrorCode {
  PhoneIsIncorrect = 100001,
  UserNotFound = 100002,
  UserAlreadyRegistered = 100003,
  VerifyCodeAlreadyUsed = 100004,
  VerifyCodeCheckLimitExceeded = 100005,
  VerifyCodeIsIncorrect = 100006,
  VerifyCodeSendingLimitExceeded = 100007,
  TimeToCheckVerifyCodeExceeded = 100008,
  TimeToSendVerifyCodeAgainDidNotCome = 100009,
}

export const ErrorMessage = {
  [CoreErrorCode.PhoneIsIncorrect]: 'Invalid phone number',
  [CoreErrorCode.UserNotFound]: 'User not found',
  [CoreErrorCode.UserAlreadyRegistered]: 'User already registered',
  [CoreErrorCode.VerifyCodeAlreadyUsed]: 'Verify code already used',
  [CoreErrorCode.VerifyCodeCheckLimitExceeded]:
    'The limit for checking codes has been exceeded',
  [CoreErrorCode.VerifyCodeIsIncorrect]: 'Invalid verification code specified',
  [CoreErrorCode.VerifyCodeSendingLimitExceeded]:
    'The limit for sending a code to a phone number has been exceeded',
  [CoreErrorCode.TimeToCheckVerifyCodeExceeded]:
    'The time allotted for checking the code (5 minutes) has expired',
  [CoreErrorCode.TimeToSendVerifyCodeAgainDidNotCome]:
    'The time to send the verification code again has not yet arrived',
};
