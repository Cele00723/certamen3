import { Atencion } from '../../dto/atencion/atencion';
import { AtencionApi } from '../../dto/atencion-api/atencion-api';

export class AtencionesMapper {
  static toDto(api: AtencionApi): Atencion {
    return {
      id: api.id,
      paciente: this.formatearNombre(api.pacienteNombre, api.pacienteApellido),
      medico: this.formatearNombre(api.medicoNombre, api.medicoApellido),
      especialidad: api.especialidad.toLowerCase(),
      fechaHora: api.fechaHora,
      prevision: api.prevision,
      copago: this.calcularCopago(api.valorConsulta, api.prevision),
      estado: api.estado,
    };
  }

  private static formatearNombre(nombre: string, apellido: string): string {
    const inicial = nombre.trim().charAt(0).toUpperCase();
    return `${inicial}. ${apellido.trim()}`;
  }

  private static calcularCopago(valorConsulta: number, prevision: string): number {
    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return Math.round(valorConsulta * 0.2);
      case 'ISAPRE':
        return Math.round(valorConsulta * 0.3);
      case 'PARTICULAR':
      default:
        return valorConsulta;
    }
  }
}