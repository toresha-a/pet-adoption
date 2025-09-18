/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PetsService {
  constructor(private prisma: PrismaService) {}

  // untuk mengambil semua record yg ada terkait pet yg sudah di adopt
  async findAll(adopted?: boolean) {
    if (adopted !== undefined) {
      return await this.prisma.pet.findMany({ where: { adopted } });
    }
    return await this.prisma.pet.findMany();
  }

  // untuk mencari dan menampilkan pet berdasarkan id yg diminta
  async findOne(id: number) {
    return await this.prisma.pet.findUnique({ where: { id } });
  }

  // untuk menambahkan pet terbaru dan juga jenisnya
  async create(name: string, type: string) {
    return this.prisma.pet.create({
      data: { name, type },
    });
  }

  // untuk mengadopsi pet dengan mengambil id pet juga id adopter jika gagal akan menampilkan pesan error.
  async adopt(id: number, adopterId: number) {
    try {
      return await this.prisma.pet.update({
        where: { id },
        data: { adopted: true, adopterId },
      });
    } catch (e) {
      throw new Error(`Gagal adopsi pet: ${e.message}`);
    }
  }

  // untuk menghapus pets berdasarkan id pets
  async remove(id: number) {
    return await this.prisma.pet.delete({ where: { id } });
  }
}

// jadi async await digunakan untuk memastikan kalau promise akan memberikan hasil yang diminta/diinput
// dan try-catch-finally digunakan untuk handling error dan cleanup process
