import { Component, OnInit, ViewChild } from '@angular/core';
import { LoanService } from '../loan';
import { Loan } from '../model/loan';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { LoanEdit } from '../loan-edit/loan-edit';
import { DialogConfirmation } from '../../core/dialog-confirmation/dialog-confirmation';


@Component({
  selector: 'app-loan-list',
  templateUrl: './loan-list.html',
  styleUrls: ['./loan-list.scss'],
  standalone: false,
})
export class LoanList implements OnInit {
  loans: Loan[] = [];
  filteredLoans: Loan[] = [];
  pagedLoans: Loan[] = [];
  displayedColumns: string[] = ['id', 'game', 'client', 'loanDate', 'returnDate', 'actions'];

  // Filtros
  filterTitle: string = '';
  filterClient: string = '';
  filterDate: Date | null = null;

  // Paginación
  pageSize = 5;
  pageIndex = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
      private loanService: LoanService,
      public dialog: MatDialog,
    ) { }

  ngOnInit() {
    this.loanService.getLoans().subscribe(loans => {
      this.loans = loans;
      this.filteredLoans = loans.slice();
      this.updatePagedLoans();
    });
  }

  filterLoans() {
    this.filteredLoans = this.loans.filter(loan =>
      (!this.filterTitle || loan.game.title.toLowerCase().includes(this.filterTitle.toLowerCase())) &&
      (!this.filterClient || loan.client.name.toLowerCase().includes(this.filterClient.toLowerCase())) &&
      (!this.filterDate || (
        new Date(loan.loanDate) <= this.filterDate! && new Date(loan.returnDate) >= this.filterDate!
      ))
    );
    this.pageIndex = 0;
    this.updatePagedLoans();
  }

  clearFilters() {
    this.filterTitle = '';
    this.filterClient = '';
    this.filterDate = null;
    this.filteredLoans = this.loans.slice();
    this.pageIndex = 0;
    this.updatePagedLoans();
  }

  deleteLoan(loan: Loan) {
    // Aquí llama a tu servicio para borrar, luego refresca la lista
    this.loans = this.loans.filter(l => l.id !== loan.id);
    this.filteredLoans = this.filteredLoans.filter(l => l.id !== loan.id);
    this.updatePagedLoans();
  }

  onPage(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePagedLoans();
  }

  updatePagedLoans() {
    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;
    this.pagedLoans = this.filteredLoans.slice(start, end);
  }

  createLoan() {    
      const dialogRef = this.dialog.open(LoanEdit, {
        data: {}
      });
  
      dialogRef.afterClosed().subscribe(result => {
        this.ngOnInit();
      });    
    } 
}
