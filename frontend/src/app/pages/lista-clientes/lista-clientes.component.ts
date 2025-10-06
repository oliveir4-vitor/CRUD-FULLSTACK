import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { Cliente } from '../../model/cliente/cliente.module';
import { ClienteService } from '../../service/cliente/cliente.service';
import { MatDialog } from '@angular/material/dialog';
import { ClienteDialogComponent } from '../cliente-dialog/cliente-dialog.component';



@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatChipsModule
  ],
  templateUrl: './lista-clientes.component.html',
  styleUrls: ['./lista-clientes.component.scss']
})

export class ClientListComponent implements OnInit {

  clientes: Cliente[] = []

  displayedColumns: string[] = ['id', 'nome', 'email', 'phone', 'status', 'timestamp', 'acoes'];

  constructor(
    private clienteService: ClienteService,
    private dialog: MatDialog
  ) { }


  ngOnInit(): void {
    this.loadClientes();
  }

  loadClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (res) => {
        this.clientes = res;
        console.log('Clientes carregados:', res);
      },
      error: (err) => console.error('Erro ao carregar clientes:', err)
    });
  }

  openDialog(cliente?: Cliente): void {
    const dialogRef = this.dialog.open(ClienteDialogComponent, {
      width: '400px',
      backdropClass: 'blurred-backdrop',
      data: cliente ? { cliente } : null
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        if (cliente) {
          this.clienteService.updateCliente(cliente.id!, result).subscribe({
            next: () => this.loadClientes(),
            error: (err) => console.error('Erro ao atualizar cliente', err)
          });
        } else {
          this.clienteService.addCliente(result).subscribe({
            next: () => this.loadClientes(),
            error: (err) => console.error('Erro ao adicionar cliente', err)
          });
        }
      }
    });
  }

  deleteCliente(id: number) {
    this.clienteService.deleteCliente(id).subscribe(() => {
      this.clientes = this.clientes.filter(c => c.id !== id);
    });
  }

  toggleStatus(cliente: Cliente): void {
    const novoStatus = cliente.status === 'ATIVO' ? 'INATIVO' : 'ATIVO';
    const clienteAtualizado = { ...cliente, status: novoStatus };

    this.clienteService.updateCliente(cliente.id!, clienteAtualizado).subscribe({
      next: () => {
        cliente.status = novoStatus; // atualiza imediatamente na UI
        console.log(`Status do cliente ${cliente.nome} atualizado para ${novoStatus}`);
      },
      error: (err) => console.error('Erro ao atualizar status:', err)
    });

  }
}