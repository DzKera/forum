import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Comment text must be a string' })
  @IsNotEmpty({ message: 'Comment text must not be empty' })
  text!: string;
}
