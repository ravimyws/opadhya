import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested } from 'class-validator';

export class WordDto {
  @IsString()
  id: string;

  @IsString()
  text: string;
}

export class CorrectTextDto {
  @IsString()
  context: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WordDto)
  words: WordDto[];

  @IsString()
  language: string;
}
