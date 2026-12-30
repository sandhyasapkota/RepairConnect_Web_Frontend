import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  MinLength,
} from "class-validator";

// Rules run from bottom to top, so IsNotEmpty stays closest to the field
export class LoginDto {
  @IsIn(["customer", "technician"], {
    message: "Please choose an account type.",
  })
  role: "customer" | "technician" = "customer";

  @IsEmail(
    {},
    {
      message:
        "Please enter a valid email address (for example, name@example.com).",
    },
  )
  @IsNotEmpty({ message: "Please enter your email address." })
  email = "";

  @MinLength(8, { message: "Password must contain at least 8 characters." })
  @IsString()
  @IsNotEmpty({ message: "Please enter your password." })
  password = "";

  remember = false;
}
