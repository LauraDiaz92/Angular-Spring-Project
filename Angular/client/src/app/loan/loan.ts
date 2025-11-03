import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Loan } from './model/loan';

@Injectable({
    providedIn: 'root'
})
export class LoanService {

    constructor(
        private http: HttpClient
    ) { }

    getLoans(loanId?: number): Observable<Loan[]> {            
        return this.http.get<Loan[]>('http://localhost:8080/loan');
    }

    saveLoan(loan: Loan): Observable<void> {
        let url = 'http://localhost:8080/loan';

        if (loan.id != null) {
            url += '/'+loan.id;
        }

        return this.http.put<void>(url, loan);
    }

    private composeFindUrl(gametitle?: String, clientName?: String) : string {
        let params = '';

        if (gametitle != null) {
            params += 'title='+gametitle;
        }

        if (clientName != null) {
            if (params != '') params += "&";
            params += "clientName="+clientName;
        }

        let url = 'http://localhost:8080/loan'

        if (params == '') return url;
        else return url + '?'+params;
    }
}

