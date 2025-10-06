// import { Component, Inject } from '@angular/core';
// import { MAT_DIALOG_DATA, MatDialogRef, MatDialogActions, MatDialogContent } from '@angular/material/dialog';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatSelectModule } from '@angular/material/select';
// import { CommonModule } from '@angular/common'
// import { Cliente } from '../../model/cliente/cliente.module';



// @Component({
//   selector: 'app-add-cliente-dialog',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule,
//     MatSelectModule,
//     MatDialogActions,
//     MatDialogContent
// ],
//   templateUrl: './cliente-dialog.component.html',
//   styleUrls: ['./cliente-dialog.component.scss']
// })
// export class ClienteDialogComponent {
//   clienteForm: FormGroup;

//   constructor(
//     private fb: FormBuilder,
//     private dialogRef: MatDialogRef<ClienteDialogComponent>,
//     @Inject(MAT_DIALOG_DATA) public data?: Cliente
//   ) {
//     this.clienteForm = this.fb.group({
//       nome: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       phone: ['', Validators.required],
//       status: ['ATIVO', Validators.required],
//     });
//   }
  

//   salvar(): void {
//     if (this.clienteForm.valid) {
//       this.dialogRef.close(this.clienteForm.value);
//     }
//   }

//   cancelar(): void {
//     this.dialogRef.close();
//   }
// }

import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { Cliente } from '../../model/cliente/cliente.module';

@Component({
  selector: 'app-cliente-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDialogActions,
    MatDialogContent
],
  templateUrl: './cliente-dialog.component.html',
  styleUrls: ['./cliente-dialog.component.scss']
})
export class ClienteDialogComponent implements OnInit {

  clienteForm!: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ClienteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { cliente?: Cliente }
  ) {}

  ngOnInit(): void {
    this.isEditMode = !!this.data?.cliente;

    // 🧩 Inicializa o form com valores padrão ou dados do cliente
    this.clienteForm = this.fb.group({
      nome: [this.data?.cliente?.nome || ''],
      email: [this.data?.cliente?.email || ''],
      phone: [this.data?.cliente?.phone || ''],
      status: [this.data?.cliente?.status || 'INATIVO']
    });
  }

  /** 🔁 Alterna o status entre ATIVO e INATIVO */
  toggleStatus(): void {
    const current = this.clienteForm.get('status')?.value;
    this.clienteForm.patchValue({
      status: current === 'ATIVO' ? 'INATIVO' : 'ATIVO'
    });
  }

  /** 💾 Salva o cliente e fecha o diálogo */
  salvar(): void {
    if (this.clienteForm.valid) {
      this.dialogRef.close(this.clienteForm.value);
    }
  }

  cancelar(): void {
    this.dialogRef.close();
  }
}
