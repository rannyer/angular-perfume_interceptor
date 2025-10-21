import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { LoginRequest } from '../models/login-request.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenSignal = signal<string | null>(null)

  constructor(private http:HttpClient){}

  login(login:LoginRequest, remember:boolean){
    return this.http.post<{token:string}>('http://localhost:8080/auth/login', login)
      .subscribe({
        next: (res) => {
          this.tokenSignal.set(res.token)
          // if(remember){
          //   localStorage.setItem('token')
          // }
          console.log(this.tokenSignal())
        },
        error:(err)=> console.error("Erro no login", err)
      })
  }

  getToken():string | null{
    return this.tokenSignal()
  }

  logout(){
    this.tokenSignal.set(null)
  }
}
