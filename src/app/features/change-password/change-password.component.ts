import { Component, inject, OnInit } from '@angular/core';
import { PasswordService } from '../../core/services/password.service';
import {
  FormControl,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-change-password',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent implements OnInit {
  private readonly passwordService = inject(PasswordService);
  private readonly fb = inject(FormBuilder);
  body: object = {};

  ngOnInit(): void {}

  changePassword: FormGroup = this.fb.nonNullable.group(
    {
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
        ],
      ],
      newPassword: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
        ],
      ],

      rePassword: ['', Validators.required],
    },
    { validators: this.confirmPassword },
  );

  confirmPassword(group: AbstractControl) {
    const password = group.get('newPassword')?.value;
    const rePassword = group.get('rePassword')?.value;
    if (password !== rePassword && rePassword !== '') {
      group.get('rePassword')?.setErrors({ misMach: true });
      return { misMach: true };
    } else {
      return null;
    }
  }

  createBody(): void {
    this.body = {
      password: this.changePassword.get('password')?.value,
      newPassword: this.changePassword.get('newPassword')?.value,
    };
    console.log(this.body);
    this.changePasswordFun(this.body);
  }

  changePasswordFun(body: object): void {
    this.passwordService.changePassword(body).subscribe({
      next: (res) => {
        console.log(res);
      },
    });
  }

  submitPassword(e: Event): void {
    e.preventDefault();
    this.createBody();
  }
}
