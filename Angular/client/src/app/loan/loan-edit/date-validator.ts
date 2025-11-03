import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class DateValidator {
  
  /**
   * Validador para asegurar que la fecha de fin sea posterior o igual a la fecha de inicio
   */
  static fechaFinPosterior(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const fechaInicio = formGroup.get('fechaInicio')?.value;
      const fechaFin = formGroup.get('fechaFin')?.value;

      if (!fechaInicio || !fechaFin) {
        return null; 
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      if (fin < inicio) {
        return { fechaFinAnterior: true };
      }

      return null;
    };
  }

  /**
   * Validador para asegurar que el préstamo no supere los 14 días
   */
  static duracionMaxima(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const fechaInicio = formGroup.get('fechaInicio')?.value;
      const fechaFin = formGroup.get('fechaFin')?.value;

      if (!fechaInicio || !fechaFin) {
        return null;
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      const diffTime = Math.abs(fin.getTime() - inicio.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 14) {
        return { duracionExcedida: true };
      }

      return null;
    };
  }

  /**
   * Validador combinado que aplica ambas reglas de fecha
   */
  static validarFechasPrestamo(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const errorFechaFin = DateValidator.fechaFinPosterior()(formGroup);
      const errorDuracion = DateValidator.duracionMaxima()(formGroup);

      if (errorFechaFin) return errorFechaFin;
      if (errorDuracion) return errorDuracion;

      return null;
    };
  }
}

