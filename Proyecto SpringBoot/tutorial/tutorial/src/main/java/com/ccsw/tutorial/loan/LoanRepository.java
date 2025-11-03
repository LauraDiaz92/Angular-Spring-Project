package com.ccsw.tutorial.loan;

import com.ccsw.tutorial.loan.model.Loan;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

/**
 * @author ccsw
 */
public interface LoanRepository extends CrudRepository<Loan, Long>, JpaSpecificationExecutor<Loan> {

    /**
     * Encuentra todos los préstamos de un juego específico
     *
     * @param gameId PK del juego
     * @return {@link List} de {@link Loan}
     */
    List<Loan> findByGameId(Long gameId);

    /**
     * Encuentra todos los préstamos de un cliente específico
     *
     * @param clientId PK del cliente
     * @return {@link List} de {@link Loan}
     */
    List<Loan> findByClientId(Long clientId);
}

