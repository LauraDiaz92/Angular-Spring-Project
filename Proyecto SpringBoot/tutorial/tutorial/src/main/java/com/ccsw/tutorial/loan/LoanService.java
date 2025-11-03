package com.ccsw.tutorial.loan;

import com.ccsw.tutorial.loan.model.Loan;
import com.ccsw.tutorial.loan.model.LoanDto;

import java.util.List;

/**
 * @author ccsw
 */
public interface LoanService {

    /**
     * Recupera todos los préstamos
     *
     * @return {@link List} de {@link Loan}
     */
    List<Loan> findAll();

    /**
     * Guarda o modifica un préstamo, verificando las reglas de negocio
     *
     * @param id PK de la entidad
     * @param dto datos de la entidad
     * @throws IllegalArgumentException si se violan las reglas de negocio
     */
    void save(Long id, LoanDto dto);

    /**
     * Elimina un préstamo
     *
     * @param id PK de la entidad
     */
    void delete(Long id);
}
