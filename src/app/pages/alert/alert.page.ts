import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: false,
})
export class AlertPage implements OnInit {

  constructor(private alertCtrl: AlertController) { }

  ngOnInit() {
  }

  async presentAlert() {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert!',
      buttons: ['OK']
    });

    await alert.present();
  }

  async presentAlertMultilpeButton() {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert with multiple buttons!',
      buttons: ['OK', 'Open model', 'Cancel']
    });

    await alert.present();
  }

  async preseentalertmultiple() {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert',
      buttons: [
        {
          text: 'OK',
          handler: () => {
            console.log('Click en OK');
          }
        },
        {
          text: 'cancelar',
          handler: () => {
            console.log('Click en cancelar');
          }
        },


      ]
    });

    await alert.present();
  }

}
