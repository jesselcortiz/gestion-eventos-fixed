import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.page.html',
  styleUrls: ['./event-form.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class EventFormPage {

  event = {
    title: '',
    date: ''
  };

  saveEvent() {
    localStorage.setItem('event', JSON.stringify(this.event));
    alert('Evento guardado localmente');
  }
}
