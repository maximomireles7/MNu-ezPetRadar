import { PetType } from "../enums/pettype";
import { PetSize } from "../enums/petsize";

export interface LostPetCDto {

  name: string;

  species: PetType;

  breed: string;

  color: string;

  size: PetSize;

  description: string;

  photo_url?: string;

  owner_name: string;

  owner_email: string;

  owner_phone: string;

  lat: number;

  lon: number;

  address: string;

  lost_date: Date;

}