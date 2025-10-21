import { Component, signal } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/login-request.model';

@Component({
  standalone:true,
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loading = signal(false)
  errorMsg = signal<string | null>(null)
  form!:FormGroup

  constructor(private fb:FormBuilder, private auth:AuthService, private router:Router){
    this.form = this.fb.group({
      login:['',[Validators.required]],
      password: ['',[Validators.required, Validators.minLength(2)]],
      remember: [true]
    })

  }


  submit(){
    this.errorMsg.set(null)
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    const {login, password, remember} = this.form.value
    const data: LoginRequest = {login: login!, password:password!}

    this.loading.set(true)
    this.auth.login(data, remember!)

  }
  logout(){
    this.auth.logout()
  }

  
}
