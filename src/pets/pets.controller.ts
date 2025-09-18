/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { PetsService } from './pets.service';
import { CreatePetDto } from 'src/dto/create-pet.dto';
import { AdoptPetDto } from 'src/dto/adopt-pet.dto';

@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  // @Get()
  // getPets(@Query('adopted') adopted?: string) {
  //   return this.petsService.findAll(adopted ? adopted === 'true' : undefined);
  // }
  @Get()
  async getPets(@Query(`adopted`) adopted?: string) {
    try {
      return await this.petsService.findAll(
        adopted ? adopted == `true` : undefined,
      );
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  @Get(':id')
  async getPet(@Param('id') id: string) {
    try {
      return await this.petsService.findOne(Number(id));
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  // @Post()
  // addPet(@Body('name') name: string, @Body('type') type: string) {
  //   return this.petsService.create(name, type);
  // }

  @Post()
  async addPet(@Body() CreatePetDto: CreatePetDto) {
    try {
      return await this.petsService.create(
        CreatePetDto.name,
        CreatePetDto.type,
      );
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  // @Patch(':id/adopt')
  // adoptPet(@Param('id') id: string, @Body('adopterId') adopterID: string) {
  //   return this.petsService.adopt(Number(id), Number(adopterID));
  // }

  @Patch(`:id/adopt`)
  async adoptPet(@Param(`id`) id: string, @Body() AdoptPetDto: AdoptPetDto) {
    try {
      return await this.petsService.adopt(Number(id), AdoptPetDto.adopterId);
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  @Delete(':id')
  async deletePet(@Param('id') id: string) {
    try {
      return await this.petsService.remove(Number(id));
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }
}
