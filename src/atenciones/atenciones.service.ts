import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api/atencion-api';

@Injectable()
export class AtencionesService {
  private readonly baseUrl = 'http://localhost:3001/api/atenciones';

  async findAll(): Promise<AtencionApi[]> {
    try {
      const response = await axios.get<AtencionApi[]>(this.baseUrl);
      return response.data;
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones desde el servidor central',
      );
    }
  }

  async findOne(id: string): Promise<AtencionApi> {
    try {
      const response = await axios.get<AtencionApi>(`${this.baseUrl}/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException(`Atención médica con ID ${id} no encontrada`);
      }
      throw new InternalServerErrorException(
        'Error al consultar la atención en el servidor central',
      );
    }
  }
}