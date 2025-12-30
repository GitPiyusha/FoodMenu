import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AddCards } from './MyComponents/add-cards/add-cards';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    MatButtonToggleModule, // ✅ Veg / Non-Veg toggle
    AddCards
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  // 🔍 Search
  searchText = '';

  // 🌱 Veg / Non-Veg Filter
  foodFilter: 'all' | 'veg' | 'non-veg' = 'all';

  // 🍽 UI state
  selectedDish: string | null = null;
  showToast = false;
  toastMessage = '';

  // 🍔 Data
  foods: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadFoods();
  }

  // 📥 Load foods from backend
  loadFoods() {
    this.http.get<any[]>('http://localhost:3000/api/foods')
      .subscribe({
        next: (data) => {
          this.foods = data;
          console.log('Foods loaded:', data);
        },
        error: (err) => {
          console.error('Error loading foods', err);
        }
      });
  }

  // 🗑 Delete food
  deleteFood(id: number) {
    this.http.delete(`http://localhost:3000/api/foods/${id}`)
      .subscribe({
        next: () => {
          this.loadFoods(); // 🔄 refresh list
        },
        error: err => console.error('Delete failed', err)
      });
  }

  // 🍽 Select card
  selectDish(name: string) {
    this.selectedDish = name;
    this.toastMessage = `You selected ${name}`;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 2000);
  }

  // 🔎 Search + Veg/Non-Veg filter
  get filteredFoods() {
    return this.foods.filter(food => {

      const matchesSearch =
        food.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesType =
        this.foodFilter === 'all' || food.type === this.foodFilter;

      return matchesSearch && matchesType;
    });
  }
}
