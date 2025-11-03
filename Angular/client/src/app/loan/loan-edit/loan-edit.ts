import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { LoanService } from '../loan';
import { Loan } from '../model/loan';
import { GAME_DATA } from '../../game/model/mock-games';
import { DateValidator} from './date-validator';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Client } from '../../client/model/client';
import { Game } from '../../game/model/game';
import { ClientService } from '../../client/client';
import { GameService } from '../../game/game';


@Component({
  selector: 'app-loan-edit',
  standalone: false,
  templateUrl: './loan-edit.html',
  styleUrl: './loan-edit.scss'
})

export class LoanEdit implements OnInit {
  
  loan : Loan;
  clients: Client[] = [];
  games: Game[] = [];
  loanForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<LoanEdit>,
    private loanService: LoanService,
    private gameService: GameService,
    private clientService: ClientService,
    private fb: FormBuilder

  ) { }

  ngOnInit(): void {
    this.loanForm = this.fb.group({
      id: [''],
      clientId: ['', Validators.required],
      gameId: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFin: ['', Validators.required]
    }, {
      validators: DateValidator.validarFechasPrestamo()
    });

      this.gameService.getGames().subscribe(games => {
          this.games = games
      });

      this.clientService.getClients().subscribe(clients => {
          this.clients = clients
      });

  }

  onSave() {
  if (this.loanForm.invalid) {
    if (this.loanForm.hasError('fechaFinAnterior')) {
      alert('La fecha de fin no puede ser anterior a la fecha de inicio');
    }
    if (this.loanForm.hasError('duracionExcedida')) {
      alert('El préstamo no puede durar más de 14 días');
    }
    return;
  }
  
    // Construir el objeto loan con los valores del formulario
  this.loan = {
    id: this.loanForm.value.id || null,
    client: { 
      id: this.loanForm.value.clientId,
      name: ''
    } as Client,
    game: { 
      id: this.loanForm.value.gameId,
      title: '' 
    } as Game,
    loanDate: this.loanForm.value.fechaInicio,
    returnDate: this.loanForm.value.fechaFin
  };
  
  this.loanService.saveLoan(this.loan).subscribe({
    next: (result) => {
      this.dialogRef.close();
    },
    error: (err) => {
      const errorMessage = err.error?.message || err.error || 'Error al guardar el préstamo';
      alert(errorMessage);
    }
  });   
}

  onClose() {
    this.dialogRef.close();
  }
}
