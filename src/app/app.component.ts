import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FuncaoComponent } from './funcao/funcao.component';

@Component({
  selector: 'app-root',
  imports: [FuncaoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'aula-trabalho-front';
}
