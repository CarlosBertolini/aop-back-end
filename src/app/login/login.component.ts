import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';  

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  onSubmit() {
    if (this.username === 'usuario' && this.password === 'senha') {
      this.errorMessage = '';
      console.log('Login realizado com sucesso via XHR');
    } else {
      this.errorMessage = 'Credenciais inválidas. Tente novamente.';
    }
  }
}