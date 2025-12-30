import { Component, OnInit, VERSION } from '@angular/core';
export interface Account {
  accountNo: string;
  branch: string;
  balance: number;
  amount: number;
  isEdit: boolean;
  oldAmount?: number;
}
@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.css' ]
})
export class AppComponent  implements OnInit {

  accounts: any[] = [];
  totalAmount = 0;

  ngOnInit() {
    this.accounts = [
      {
        accountNo: 'ACC001',
        branch: 'Chennai',
        balance: 50000,
        amount: 0,
        isEdit: false
      },
      {
        accountNo: 'ACC002',
        branch: 'Madurai',
        balance: 75000,
        amount: 0,
        isEdit: false
      },
      {
        accountNo: 'ACC003',
        branch: 'Coimbatore',
        balance: 30000,
        amount: 0,
        isEdit: false
      }
    ];
  }

  editRow(row: any) {
    row.oldAmount = row.amount;   // store old value
    row.isEdit = true;
  }

  saveRow(row: any) {
    row.isEdit = false;
    delete row.oldAmount;
    this.calculateTotal();
  }

  cancelRow(row: any) {
    row.amount = row.oldAmount;   // restore old value
    row.isEdit = false;
    delete row.oldAmount;
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.accounts.reduce(
      (sum, row) => sum + (Number(row.amount) || 0), 0
    );
  }
}
