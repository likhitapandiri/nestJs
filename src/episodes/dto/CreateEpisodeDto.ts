import { IsString, IsOptional } from 'class-validator';

export class CreateEpisodeDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;
}
