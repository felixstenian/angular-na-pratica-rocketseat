import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationRouters } from '../../../config';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  ApplicationRouters = ApplicationRouters
}
