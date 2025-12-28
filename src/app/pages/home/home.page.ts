import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Camera, CameraResultType } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule, FormsModule]
})
export class HomePage {
  events: any[] = [];
  newEventName: string = '';
  eventPhoto: string | undefined;
  eventLocation: string | undefined;

  openCreateEvent() {
    if (!this.newEventName) return;
    this.events.push({
      name: this.newEventName,
      photo: this.eventPhoto,
      location: this.eventLocation
    });
    this.newEventName = '';
    this.eventPhoto = undefined;
    this.eventLocation = undefined;
  }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri
      });
      this.eventPhoto = image.webPath || image.path;
    } catch (error) {
      console.log('Error tomando foto:', error);
      alert('No se pudo tomar la foto (funciona solo en dispositivo)');
    }
  }

  async getCurrentLocation() {
    try {
      const position = await Geolocation.getCurrentPosition();
      this.eventLocation = `${position.coords.latitude}, ${position.coords.longitude}`;
    } catch (error) {
      console.log('Error obteniendo ubicación:', error);
      alert('No se pudo obtener ubicación (funciona solo en dispositivo)');
    }
  }
}
