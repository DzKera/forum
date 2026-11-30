import { Transform } from 'class-transformer';
import { IsString, Matches, MinLength } from 'class-validator';

const normalize = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export class CredentialsDto {
  @Transform(normalize)
  @IsString()
  @Matches(/^[a-z0-9_]{3,40}$/, {
    message:
      'Username must be between 3 and 40 characters and contain only letters, numbers, or symbols.',
  })
  username!: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters.' })
  password!: string;
}
