export const HttpResponse = {
  // Auth & Login
  INVALID_CREDENTIALS: 'Invalid email or password!',
  UNAUTHORIZED_ACCESS: 'You are not authorized to access this resource.',
  LOGIN_SUCCESS: 'Login successful.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  AUTH_FAILED: 'Authentication failed.',
  NO_TOKENS: 'No authentication tokens found.',
  INVALID_TOKEN: 'Invalid access token.',
  INVALID_REFRESH: 'Invalid refresh token.',
  TOKEN_VALID: 'Token is valid.',
  GOOGLE_LOGIN_SUCCESS:"Google login successfully completed",

  // Signup & Registration
  USER_ALREADY_EXISTS: 'User already exists with this email.',
  SIGNUP_SUCCESS: 'Account created successfully.',
  ACCOUNT_VERIFICATION_PENDING: 'Account verification is pending.',
  ACCOUNT_VERIFIED: 'Your account has been verified.',

  // OTP & Verification
  WRONG_OTP: 'The OTP entered is incorrect.',
  OTP_VERIFICATION_SUCCESS: 'OTP verified successfully.',
  OTP_SENT_SUCCESS: 'OTP has been sent to your email.',
  OTP_RESEND_SUCCESS: 'OTP has been resent successfully.',
  OTP_RESEND_FAILED: 'Failed to resend OTP.',
  EMAIL_REQUIRED: 'Email is required.',

  // Password Reset
  EMAIL_NOT_REGISTERED: 'Email is not registered.',
  RESET_LINK_SENT: 'Password reset link sent to your email.',
  PASSWORD_RESET_SUCCESS: 'Password reset successful.',

  // Slot Booking
  SLOT_ALREADY_BOOKED: 'This slot is already booked.',
  SLOT_BOOKING_SUCCESS: 'Slot booked successfully.',
  SLOT_CANCELLED: 'Slot booking cancelled successfully.',
  SLOT_NOT_FOUND: 'Requested slot not found.',
  SLOT_TIME_INVALID: 'Invalid slot time selected.',
  SLOT_CONFLICT: 'The selected slot overlaps with another booking.',

  // Video Call & Meetings
  MEETING_CREATED: 'Meeting scheduled successfully.',
  MEETING_UPDATED: 'Meeting updated successfully.',
  MEETING_CANCELLED: 'Meeting cancelled successfully.',
  MEETING_NOT_FOUND: 'Meeting not found.',
  MEETING_JOIN_SUCCESS: 'Joined meeting successfully.',
  MEETING_ENDED: 'Meeting ended successfully.',
  VIDEO_CALL_STARTED: 'Video call started.',
  VIDEO_CALL_ENDED: 'Video call ended.',
  VIDEO_CALL_NOT_AVAILABLE: 'Video call link is not available.',

  // Notifications
  NOTIFICATION_SENT: 'Notification sent successfully.',
  NOTIFICATION_FAILED: 'Failed to send notification.',

  // Resource & Generic
  USER_NOT_FOUND: 'User not found.',
  NOT_FOUND: 'Requested resource not found.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
  BAD_REQUEST: 'Invalid request data.',

  // Multi-Tenant / System
  TENANT_CONNECTION_ERROR: 'Could not establish tenant database connection.',
};
