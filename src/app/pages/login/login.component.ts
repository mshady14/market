import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.errorMsg = 'من فضلك أكمل الحقول بشكل صحيح.';
      return;
    }

    this.loading = true;
    this.errorMsg = '';

    // محاكاة تسجيل الدخول
    setTimeout(() => {
      this.loading = false;
      // تحقق من اسم المستخدم وكلمة المرور (مثال بسيط)
      if (
        this.form.value.username === 'admin' &&
        this.form.value.password === '123456'
      ) {
        localStorage.setItem('loggedIn', 'true');
        this.router.navigate(['/products']);
      } else {
        this.errorMsg = 'اسم المستخدم أو كلمة المرور غير صحيحة.';
      }
    }, 1500);
  }
}
