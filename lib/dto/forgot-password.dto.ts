import { IsEmail, IsNotEmpty } from "class-validator";

// Rules run from bottom to top
export class ForgotPasswordDto {
  @IsEmail({}, { message: "Please enter a valid email address (for example, name@example.com)." })
  @IsNotEmpty({ message: "Please enter your email address." })
  email = "";
}
