package com.ccsw.tutorial.loan;

import com.ccsw.tutorial.client.ClientService;
import com.ccsw.tutorial.game.GameService;
import com.ccsw.tutorial.loan.model.Loan;
import com.ccsw.tutorial.loan.model.LoanDto;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

/**
 * @author ccsw
 */
@Service
@Transactional
public class LoanServiceImpl implements LoanService {

    @Autowired
    LoanRepository loanRepository;

    @Autowired
    GameService gameService;

    @Autowired
    ClientService clientService;

    /**
     * {@inheritDoc}
     */
    @Override
    public List<Loan> findAll() {
        return (List<Loan>) this.loanRepository.findAll();
    }

    /**
     * {@inheritDoc}
     */
    @Override
    public void save(Long id, LoanDto dto) {
        Loan loan;

        if (id == null) {
            loan = new Loan();
        } else {
            loan = this.loanRepository.findById(id).orElse(null);
        }

        // Validar que las fechas sean correctas
        validateDates(dto.getLoanDate(), dto.getReturnDate());

        // Validar que el juego no esté prestado a dos clientes distintos en las mismas fechas
        validateGameAvailability(dto.getGame().getId(), dto.getClient().getId(), dto.getLoanDate(), dto.getReturnDate(), id);

        // Validar que el cliente no tenga más de 2 juegos prestados en las mismas fechas
        validateClientLoanLimit(dto.getClient().getId(), dto.getLoanDate(), dto.getReturnDate(), id);

        // Si todas las validaciones pasan, guardar el préstamo
        assert loan != null;
        loan.setGame(gameService.get(dto.getGame().getId()));
        loan.setClient(clientService.get(dto.getClient().getId()));
        loan.setLoanDate(dto.getLoanDate());
        loan.setReturnDate(dto.getReturnDate());

        this.loanRepository.save(loan);
    }

    /**
     * {@inheritDoc}
     */
    @Override
    public void delete(Long id) {
        this.loanRepository.deleteById(id);
    }

    /**
     * Valida que las fechas del préstamo cumplan las reglas:
     * - La fecha de devolución no puede ser anterior a la fecha de préstamo
     * - El periodo máximo es de 14 días
     */
    private void validateDates(LocalDate loanDate, LocalDate returnDate) {
        if (returnDate.isBefore(loanDate)) {
            throw new IllegalArgumentException("La fecha de devolución no puede ser anterior a la fecha de préstamo");
        }

        long daysBetween = ChronoUnit.DAYS.between(loanDate, returnDate);
        if (daysBetween > 14) {
            throw new IllegalArgumentException("El periodo de préstamo no puede superar los 14 días");
        }
    }

    /**
     * Valida que el juego no esté prestado a otro cliente en las fechas solicitadas
     */
    private void validateGameAvailability(Long gameId, Long clientId, LocalDate loanDate, LocalDate returnDate, Long currentLoanId) {
        List<Loan> existingLoans = loanRepository.findByGameId(gameId);

        for (Loan existingLoan : existingLoans) {
            // Ignorar el préstamo actual si estamos editando
            if (existingLoan.getId().equals(currentLoanId)) {
                continue;
            }

            // Ignorar si es el mismo cliente
            if (existingLoan.getClient().getId().equals(clientId)) {
                continue;
            }

            // Verificar si hay solapamiento de fechas
            if (datesOverlap(loanDate, returnDate, existingLoan.getLoanDate(), existingLoan.getReturnDate())) {
                throw new IllegalArgumentException("El juego ya está prestado a otro cliente en esas fechas");
            }
        }
    }

    /**
     * Valida que el cliente no tenga más de 2 juegos prestados en las fechas solicitadas
     */
    private void validateClientLoanLimit(Long clientId, LocalDate loanDate, LocalDate returnDate, Long currentLoanId) {
        List<Loan> clientLoans = loanRepository.findByClientId(clientId);

        int overlappingLoans = 0;

        for (Loan existingLoan : clientLoans) {
            // Ignorar el préstamo actual si estamos editando
            if (existingLoan.getId().equals(currentLoanId)) {
                continue;
            }

            // Contar préstamos que se solapan
            if (datesOverlap(loanDate, returnDate, existingLoan.getLoanDate(), existingLoan.getReturnDate())) {
                overlappingLoans++;
            }
        }

        if (overlappingLoans >= 2) {
            throw new IllegalArgumentException("El cliente ya tiene 2 juegos prestados en esas fechas");
        }
    }

    /**
     * Verifica si dos rangos de fechas se solapan
     */
    private boolean datesOverlap(LocalDate start1, LocalDate end1, LocalDate start2, LocalDate end2) {
        return !start1.isAfter(end2) && !end1.isBefore(start2);
    }
}

