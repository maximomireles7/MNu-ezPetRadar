import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoundPetsService } from './found-pets.service';
import { FoundPetsController } from './found-pets.controller';
import { FoundPet } from './found-pets.entity';
import { EmailModule } from '../../email/email.module';


@Module({
  imports: [
    TypeOrmModule.forFeature([FoundPet]),
    EmailModule
  ],
  providers: [FoundPetsService],
  controllers: [FoundPetsController]
})
export class FoundPetsModule {}