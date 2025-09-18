/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { AdopterService } from './adopter.service';
import { error } from 'console';
import { createAdopterDto } from 'src/dto/create-adopter.dto';

@Controller('adopters')
export class AdopterController {
  constructor(private readonly adopterService: AdopterService) {}

  @Get()
  async getAdopters() {
    try {
      return await this.adopterService.findAll();
    } catch (e) {
      throw new error(`Error: ${e.message}`);
    } finally {
      console.log(`All process finished`);
    }
  }

  @Get(':id')
  async getAdopter(@Param('id') id: string) {
    try {
      return await this.adopterService.findOne(Number(id));
    } catch (e) {
      throw new Error(e);
    } finally {
      console.log('All process finished');
    }
  }

  // @Post()
  // async addAdopter(@Body('name') name: string, @Body('email') email: string) {
  //   return await this.adopterService.create(name, contact);
  // }

  @Post()
  async addAdopter(@Body() createAdopterDto: createAdopterDto) {
    try {
      return await this.adopterService.create(
        createAdopterDto.name,
        createAdopterDto.email,
      );
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  @Delete(':id')
  async deleteAdopter(@Param('id') id: string) {
    try {
      return await this.adopterService.remove(Number(id));
    } catch (e) {
      throw new Error(`error: ${e.message}`);
    } finally {
      console.log(`all process finished`);
    }
  }

  // @Delete(':id')
  // deleteAdopter(@Param('id') id: string) {
  //   return this.adopterService.remove(Number(id));
  // }
}
