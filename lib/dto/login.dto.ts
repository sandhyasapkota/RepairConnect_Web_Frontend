import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  MinLength,
} from "class-validator";

export class LoginDto {
  @IsIn(["customer", "technician"], {
    message: "Please choose an account type.",
  })
  role: "customer" | "technician" = "customer";

  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, {
    message:
      "Please enter a valid email address (for example, name@example.com).",
  })
  email = "";

  @IsString()
  @IsNotEmpty({ message: "Please enter your password." })
  @MinLength(8, {
    message: "Password must contain at least 8 characters.",
  })
  password = "";

  remember = false;
}
