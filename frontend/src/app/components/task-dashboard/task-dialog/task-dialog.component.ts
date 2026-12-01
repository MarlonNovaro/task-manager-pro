import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Task, TaskPriority, TaskStatus } from '../../../models/task.model';

@Component({
    selector: 'app-task-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatDatepickerModule
    ],
    templateUrl: './task-dialog.component.html',
    styleUrl: './task-dialog.component.scss'
})
export class TaskDialogComponent implements OnInit {

    taskForm!: FormGroup;
    isEditMode: boolean = false;

    priorities: TaskPriority[] = ['BAJA', 'MEDIA', 'ALTA', 'URGENTE'];
    statuses: TaskStatus[] = ['PENDIENTE', 'EN_PROCESO', 'COMPLETADA', 'CANCELADA'];

    constructor(
        private fb: FormBuilder,
        private dialogRef: MatDialogRef<TaskDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data?: Task // Si viene data, es modo edición
    ) { }

    ngOnInit(): void {
        this.isEditMode = !!this.data;
        this.initForm();
    }

    private initForm(): void {
        this.taskForm = this.fb.group({
            title: [
                this.data?.title || '',
                [Validators.required, Validators.minLength(3), Validators.maxLength(100)]
            ],
            description: [
                this.data?.description || '',
                [Validators.maxLength(500)]
            ],
            priority: [
                this.data?.priority || 'MEDIA',
                [Validators.required]
            ],
            status: [
                this.data?.status || 'PENDIENTE',
                [Validators.required]
            ],
            dueDate: [
                this.data?.dueDate ? new Date(this.data.dueDate) : null
            ]
        });
    }

    onSubmit(): void {
        if (this.taskForm.invalid) {
            this.taskForm.markAllAsTouched();
            return;
        }

        const formValue = { ...this.taskForm.value };
        if (formValue.dueDate) {
            const d = new Date(formValue.dueDate);
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            formValue.dueDate = `${year}-${month}-${day}T23:59:59`;
        } else {
            formValue.dueDate = null;
        }

        // Cerramos el modal y devolvemos los datos limpios al Dashboard
        this.dialogRef.close(formValue);
    }

    onCancel(): void {
        this.dialogRef.close();
    }
}