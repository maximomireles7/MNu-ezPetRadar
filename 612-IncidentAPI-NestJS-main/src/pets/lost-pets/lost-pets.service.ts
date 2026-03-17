import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LostPet } from './lost-pets.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LostPetsService {
  constructor(
    @InjectRepository(LostPet)
    private repo: Repository<LostPet>,
  ) {}

  async create(data: any) {
    const pet = this.repo.create({
      ...data,
      location: {
        type: 'Point',
        coordinates: [data.lon, data.lat], 
      },
    });

    return this.repo.save(pet);
  }
}
