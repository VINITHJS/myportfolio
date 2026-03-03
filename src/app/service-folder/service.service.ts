import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' 
})
export class CommunicationService {
  private apiUrl = 'https://api.nexskillup.com/communication/send-email';

  constructor() {
    
  }
}