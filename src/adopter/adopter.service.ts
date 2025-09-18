/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AdopterService {
  constructor(private prisma: PrismaService) {}

  // dengan menggunakan findAll berarti menggunakan promise untuk mendapatkan hasil pencarian semua adopter yang dan juga petsnya yg diadopsi
  async findAll() {
    try {
      const adopters = await this.prisma.adopter.findMany({
        include: { pets: true },
      });
      return adopters;
    } catch (e) {
      throw new Error(`Gagal mengambil data adopters: ${e.message}`);
    } finally {
      console.log('FindAll adopters database query completed');
    }
  }

  // menggunakan findone untuk mencari adopter dan juga pets yg diadopt berdasarkan id tapi akan menampilkan error jika id yg diinput tidak ditemukan.
  async findOne(id: number) {
    try {
      const adopter = await this.prisma.adopter.findUnique({
        where: { id },
        include: { pets: true },
      });
      if (!adopter) {
        throw new Error(`Adopter dengan ID ${id} tidak ditemukan`);
      }
      return adopter;
    } catch (e) {
      throw new Error(`Gagal mencari adopter: ${e.message}`);
    } finally {
      console.log('FindOne adopter database query completed');
    }
  }

  // untuk menambahkan adopter baru dengan menginput nama dan email di body json
  async create(name: string, email: string) {
    try {
      const newAdopter = await this.prisma.adopter.create({
        data: { name, email },
      });
      return newAdopter;
    } catch (e) {
      throw new Error(`Gagal membuat adopter baru: ${e.message}`);
    } finally {
      console.log('Create adopter database query completed');
    }
  }

  // untuk menghapus adopter berdasarkan id yang ada
  async remove(id: number) {
    try {
      const deleted = await this.prisma.adopter.delete({
        where: { id },
      });
      return deleted;
    } catch (e) {
      throw new Error(`Gagal menghapus adopter: ${e.message}`);
    } finally {
      console.log('Delete adopter database query completed');
    }
  }
}
