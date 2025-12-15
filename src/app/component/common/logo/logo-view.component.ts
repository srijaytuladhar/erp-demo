import { Component } from '@angular/core';
import { DummyData } from '../../../config/dummy-data';

@Component({
  selector: 'app-logo-view',
  imports: [],
  templateUrl: './logo-view.component.html',
  styleUrl: './logo-view.component.css'
})
export class LogoViewComponent {
  logo: string = DummyData.LOGOV2;
}
