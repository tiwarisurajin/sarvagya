from app.core.exceptions import AppException


class AuthException(AppException):
    def __init__(self, message: str, status_code: int = 401) -> None:
        super().__init__(message=message, status_code=status_code)


class EmailAlreadyRegisteredError(AuthException):
    def __init__(
            self, 
            message: str = "An account with this email already exists"
        ) -> None:
        super().__init__(message=message, status_code=409)


class UsernameAlreadyRegisteredError(AuthException):
    def __init__(
            self, 
            message:str= "This username is not available"
            )-> None:
        super().__init__(message=message, status_code=409)


class InvalidCredentialsError(AuthException):
    def __init__(
            self, 
            message: str = "Invalid email or password"
        ) -> None:
        super().__init__(message=message, status_code=401)


class InactiveUserError(AuthException):
    def __init__(
            self, 
            message: str = "Account is inactive"
        ) -> None:
        super().__init__(message=message, status_code=403)


class InvalidTokenError(AuthException):
    def __init__(
            self, 
            message: str = "Invalid or malformed token"
        ) -> None:
        super().__init__(message=message, status_code=401)


class TokenExpiredError(AuthException):
    def __init__(
            self, 
            message: str = "Token has expired"
        ) -> None:
        super().__init__(message=message, status_code=401)


class RefreshTokenInvalidError(AuthException):
    def __init__(
            self, 
            message: str = "Invalid or expired refresh token"
        ) -> None:
        super().__init__(message=message, status_code=401)


class InsufficientPermissionsError(AuthException):
    def __init__(
            self, 
            message: str = "You do not have permission to perform this action"
        ) -> None:
        super().__init__(message=message, status_code=403)