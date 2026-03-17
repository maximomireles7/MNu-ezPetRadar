import { PetType } from "../enums/pettype";
import { PetSize } from "../enums/petsize";

export interface FoundPetCDto {

  species: PetType;

  breed?: string;

  color: string;

  size: PetSize;

  description: string;

  photo_url?: string;

  finder_name: string;

  finder_email: string;

  finder_phone: string;

  lat: number;

  lon: number;

  address: string;

  found_date: Date;

}