import { Controller, Get, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion/atencion';
import { AtencionesMapper } from '../utils/atenciones-mapper/atenciones-mapper';
import { AtencionesService } from './atenciones.service';

@Controller('atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  @Get()
  async findAll(): Promise<Atencion[]> {
    const atencionesApi = await this.atencionesService.findAll();
    return atencionesApi.map((item) => AtencionesMapper.toDto(item));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Atencion> {
    const atencionApi = await this.atencionesService.findOne(id);
    return AtencionesMapper.toDto(atencionApi);
  }
}