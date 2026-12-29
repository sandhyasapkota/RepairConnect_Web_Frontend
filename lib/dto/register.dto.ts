import {
  Equals,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  Matches,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from "class-validator";

@ValidatorConstraint({ name: "matchesPassword", async: false })
class MatchesPasswordConstraint implements ValidatorConstraintInterface {
  validate(confirmPassword: string, args: ValidationArguments) {
    const { password } = args.object as RegisterDto;
    return confirmPassword.length === 0 || confirmPassword === password;
  }

  defaultMessage() {
    return "Passwords do not match. Please check both entries.";
  }
}

export class RegisterDto {
  @IsIn(["customer", "technician"], {
    message: "Please choose an account type.",
  })
  role: "customer" | "technician" = "customer";

  @IsString()
  @IsNotEmpty({ message: "Please enter your full name." })
  @Matches(/^(?=.*\S.*\S).*$/, {
    message: "Full name must contain at least 2 non-space characters.",
  })
  name = "";

  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, {
    message:
      "Please enter a valid email address (for example, name@example.com).",
  })
  email = "";

  @IsString()
  @IsNotEmpty({ message: "Please enter your phone number." })
  @Matches(/^(?=.*\d)[+0-9\s()-]{7,20}$/, {
    message:
      "Please enter a valid phone number (for example, +977 9841 234 567).",
  })
  phone = "";

  @IsString()
  @IsNotEmpty({ message: "Please enter your city." })
  @Matches(/\S/, { message: "Please enter a valid city name." })
  city = "";

  @IsString()
  @IsNotEmpty({ message: "Please create a password." })
  @Matches(/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, {
    message:
      "Password must be at least 8 characters and include a number and a symbol.",
  })
  password = "";

  @IsString()
  @IsNotEmpty({ message: "Please re-enter your password to confirm it." })
  @Validate(MatchesPasswordConstraint)
  confirmPassword = "";

  @Equals(true, {
    message: "Please accept the Terms of Service and Privacy Policy to continue.",
  })
  terms = false;
}
