import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-funcao',
  imports: [FormsModule],
  templateUrl: './funcao.component.html',
  styleUrl: './funcao.component.css'
})
export class FuncaoComponent {

  title = 'aula-trabalho-front';
  valor1: number=0;
  valor2: number=0;
  valorResultado: number=0;

  somar(): void {
    if (this.valor1 === 0 || this.valor2 === 0) {
      alert("Os dois campos devem estar preenchidos.");
    } else {
        this.valorResultado = this.valor1 + this.valor2;
      }
  }
  subtrair(): void {
    if (this.valor1 === 0 || this.valor2 === 0) {
      alert("Os dois campos devem estar preenchidos.");
    } else {
        this.valorResultado = this.valor1 - this.valor2;
      }
  }
  multiplicar(): void {
    if (this.valor1 === 0 || this.valor2 === 0) {
      alert("Os dois campos devem estar preenchidos.");
    } else {
      this.valorResultado = this.valor1 * this.valor2;
    }
  }
  dividir(): void {
    if (this.valor1 === 0 || this.valor2 === 0) {
      alert("Os dois campos devem estar preenchidos.");
    }  
    if (this.valor2 === 0) {
      alert("Não é possível dividir por zero.");
      this.valorResultado = 0;
    } else {
      this.valorResultado = this.valor1 / this.valor2;
    }
  }

}
