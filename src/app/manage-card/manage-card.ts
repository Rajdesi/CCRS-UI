
import { Component, OnInit } from '@angular/core';
import { CreditCardService } from '../services/credit-card.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CreditCardDetails } from '../models/CreditCardDetails';

@Component({
  selector: 'managecreditcard',
   standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './manage-card.html',
  styleUrls: ['./manage-card.css']
})
export class ManageCard implements OnInit {
  cardDetails: any[] = [];
  cardDetail: CreditCardDetails[] = [];
  loading = true;

  constructor(private cardService: CreditCardService) {}

  ngOnInit(): void {
    this.cardService.getCardDetails().subscribe({
      next: (data) => {
      console.log('API Response:', data);
        this.cardDetails = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching card details', err);
        this.loading = false;
      }
    });
  }

  editCard(card: any) {
  card.editing = true;
}

  // updateCard(card: any) {
  //   card.editing = false
  //   this.cardService.updateCard(card).subscribe({
  //     next: (res) => {
  //       card.editing = false;
  //       alert('Card updated successfully!');
  //     },
  //     error: (err) => {
  //       console.error(err);
  //       alert('Error updating card.');
  //     }
  //   });
  // }
showPopup = false;
popupTitle = '';
popupMessage = '';

updateCard(card: any) {
  card.editing = false;
  this.cardService.updateCard(card).subscribe({
    next: () => {
      this.popupTitle = 'Success';
      this.popupMessage = 'Card updated successfully!';
      this.showPopup = true;
    },
    error: () => {
      this.popupTitle = 'Error';
      this.popupMessage = 'Error updating card.';
      this.showPopup = true;
    }
  });
}

closePopup() {
  this.showPopup = false;
}
}
