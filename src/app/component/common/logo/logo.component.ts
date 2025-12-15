import { Component } from '@angular/core';
import { DummyData } from '../../../config/dummy-data';

@Component({
  selector: 'app-logo',
  imports: [],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.css'
})
export class LogoComponent {
  logo: string = DummyData.LOGOV2;
}
