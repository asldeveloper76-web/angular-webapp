import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';


@Component({
  selector: 'app-view-expenses',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './view-expenses.html',
  styleUrls: ['./view-expenses.css'],
    animations: [ // ✅ comma added before this
    trigger('formSlide', [
      transition(':enter', [
        style({ transform: 'translateX({{enterX}}%)', opacity: 0 }),
        animate(
          '300ms ease',
          style({ transform: 'translateX(0)', opacity: 1 })
        )
      ], { params: { enterX: 0 } }),
      transition(':leave', [
        animate(
          '300ms ease',
          style({ transform: 'translateX({{leaveX}}%)', opacity: 0 })
        )
      ], { params: { leaveX: 0 } })
    ])
  ]
})


export class ViewExpenses {
    selectedTab: 'login' | 'register' = 'login';
  previousTab: 'login' | 'register' = 'login';

  selectTab(tab: 'login' | 'register') {
    this.selectedTab = tab;
  }

  get enterDirection() {
  return this.previousTab === 'login' && this.selectedTab === 'register' ? 100 : -100;
}

get leaveDirection() {
  return this.selectedTab === 'login' && this.previousTab === 'register' ? 100 : -100;
}
}
