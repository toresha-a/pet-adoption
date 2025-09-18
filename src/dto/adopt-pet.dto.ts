import { IsNumber } from 'class-validator';
import { Transform } from 'class-transformer';

export class AdoptPetDto {
  @IsNumber()
  @Transform(({ value }) => Number(value))
  adopterId: number;
}
