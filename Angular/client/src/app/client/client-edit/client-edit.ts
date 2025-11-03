import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ClientService } from '../client';
import { Client } from '../model/client';

@Component({
  selector: 'app-client-edit',
  templateUrl: './client-edit.html',
  styleUrls: ['./client-edit.scss'],
  standalone: false
})
export class ClientEdit implements OnInit {

  client : Client;
  private clients: Client[] = [];

  constructor(
    public dialogRef: MatDialogRef<ClientEdit>,
    private clientService: ClientService
  ) { }

  ngOnInit(): void {
    // Obtener la lista de clientes desde el servicio cuando se abra el diálogo
    this.clientService.getClients().subscribe(
      clients => {
        this.clients = clients;
      });
      this.client = new Client();
  }

  onSave() {
    // Verificar si existe el nombre 
    const nameExists = this.clients.some(client =>
      client.name.trim().toLowerCase() ===
      this.client.name.trim().toLowerCase()
    );

    if (nameExists) {
      alert("Ya existe un cliente con ese nombre");
      return;
    } else {
       this.clientService.saveClient(this.client).subscribe(result => {
       this.dialogRef.close();
      });
    }    
  }  

  onClose() {
    this.dialogRef.close();
  }

}
