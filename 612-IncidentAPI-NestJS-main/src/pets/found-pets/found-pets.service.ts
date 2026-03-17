import { EmailService } from 'src/email/email.service';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoundPet } from './found-pets.entity';
import { generatePetEmailTemplate } from 'src/pets/templates/email-template';

@Injectable()
export class FoundPetsService {

  constructor(
    @InjectRepository(FoundPet)
    private repo: Repository<FoundPet>,
    private emailService: EmailService,
  ) {}

  async create(data: any) {
    const foundPet = await this.repo.save({
      ...data,
      location: {
        type: 'Point',
        coordinates: [data.lon, data.lat], 
      },
    });

    const matches = await this.repo.query(
      `
      SELECT *,
      ST_Distance(
        location,
        ST_SetSRID(ST_MakePoint($1, $2),4326)::geography
      ) AS distance
      FROM lost_pets
      WHERE is_active = true
      AND ST_DWithin(
        location,
        ST_SetSRID(ST_MakePoint($1,$2),4326)::geography,
        500
      )
      ORDER BY distance ASC
      `,
      [data.lon, data.lat], 
    );

  if (matches.length > 0) {
    const lostPet = matches[0]; 
    await this.emailService.sendEmail({
      to: 'edgaradriangaray@gmail.com',
      subject: 'Posible mascota encontrada cerca de ti',
      html: generatePetEmailTemplate(foundPet, lostPet),
    });
  }

    return {
      foundPet,
      matches,
    };
  }
}