
import { Component, OnInit } from '@angular/core';

interface Componente {
  icon: string;
  name: string;
  redirectTo: string;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false,
})
export class InicioPage implements OnInit {

  componentes: Componente[] = [
    {
      icon: 'accessibility-outline',
      name: 'Action Sheet',
      redirectTo: '/action-sheet'
    },
    {
      icon: 'alert-outline',
      name: 'Alert',
      redirectTo: '/alert'
    },
      {
    icon: 'create-outline',
    name: 'Input',
    redirectTo: '/input'
  }

  ];

  constructor() { }

  ngOnInit() { }

}
