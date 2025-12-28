import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // 🔍 Search
  searchText = '';

  // 🎯 Selected card
  selectedDish: string | null = null;

  // 🍞 Toast
  showToast = false;
  toastMessage = '';

  foods = [
    {
      name: 'Cheese Pizza',
      img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
      desc: 'Classic Italian pizza topped with mozzarella and rich tomato sauce.'
    },
    {
      name: 'Veg Burger',
      img: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
      desc: 'Crispy veg patty with lettuce, tomato and special sauce.'
    },
    {
      name: 'White Sauce Pasta',
      img: 'https://images.unsplash.com/photo-1759934057874-f4a3f0ed911e?fm=jpg&q=60&w=3000',
      desc: 'Creamy pasta cooked with cheese, herbs and vegetables.'
    },
    {
      name: 'Grilled Sandwich',
      img: 'https://images.unsplash.com/photo-1619096252214-ef06c45683e3',
      desc: 'Fresh vegetables grilled between buttery bread slices.'
    },
    {
      name: 'Chicken Biryani',
      img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0',
      desc: 'Fragrant rice cooked with chicken and spices.'
    },

    {
      name:'Paneer Butter Masala',
      img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGFuZWVyJTIwYnV0dGVyJTIwbWFzYWxhfGVufDB8fDB8fHww',
      desc:'Cottage cheese cubes in a rich and creamy tomato-based gravy.'
    },
    {
      name:'Tomato Soup',
      img:'https://img.freepik.com/free-photo/warm-tomato-soup-serve-bowl_1150-42626.jpg?semt=ais_hybrid&w=740&q=80',
      desc:'A warm and comforting soup made from fresh tomatoes and herbs.'
    },
    {
      name:'Ice Cake',
      img:'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f',
      desc:'A frozen dessert made with layers of ice cream and cake.'
    },
    {
      name:'Veg Tacos',
      img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Gy8zZMWvP_rP1mDKXqb1rSU0jJpEMnSnVw&s',
      desc:'Crispy taco shells filled with seasoned vegetables and toppings.'
    },
    {
      name:'Chicken Chilli',
      img:'https://images.unsplash.com/photo-1628294895950-9805252327bc',
      desc:'Spicy chicken stir-fried with bell peppers and chili sauce.'
    },
    {
      name:'Doughnuts',
      img:'https://images.unsplash.com/photo-1551024601-bec78aea704b',
      desc:'Sweet fried dough pastries, often glazed or topped with sugar.'
    },
    {
      name:'Italian Food',
      img:'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
      desc:'A variety of traditional Italian dishes including pasta, pizza, and more.'
    }
  ];
selectDish(name: string) {
  console.log('Clicked:', name); // 👈 ADD THIS

  this.selectedDish = name;
  this.toastMessage = `You selected ${name}`;
  this.showToast = true;

  setTimeout(() => {
    this.showToast = false;
  }, 2000);
}


  get filteredFoods() {
    return this.foods.filter(food =>
      food.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
