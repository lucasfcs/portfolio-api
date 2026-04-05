import { IsString, IsOptional, IsArray } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  githubUrl: string;

  @IsOptional()
  @IsString()
  liveUrl?: string;

  @IsArray()
  @IsString({ each: true })
  technologies: string[];
}
