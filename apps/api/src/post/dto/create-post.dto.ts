import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreatePostDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Сообщение не должно быть пустым ' })
  @MaxLength(150)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(10000)
  description?: string;
}
