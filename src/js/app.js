import {nanoid} from 'nanoid';
import Chart from 'chart.js/auto';
import * as basicLightbox from 'basiclightbox';
import {alert, notice, info, success, error, defaultModules} from '@pnotify/core/dist/PNotify.js';
// const products = [
//   {
//     name: "Ноутбук",
//     category: "Електроніка",
//     price: 32000,
//     inStock: true,
//     rating: 4.8,
//   },
//   {
//     name: "Смартфон",
//     category: "Електроніка",
//     price: 18500,
//     inStock: true,
//     rating: 4.7,
//   },
//   {
//     name: "Навушники",
//     category: "Аксесуари",
//     price: 2500,
//     inStock: false,
//     rating: 4.5,
//   },
//   {
//     name: "Клавіатура",
//     category: "Комп'ютерна техніка",
//     price: 1800,
//     inStock: true,
//     rating: 4.6,
//   },
//   {
//     name: "Миша",
//     category: "Комп'ютерна техніка",
//     price: 1200,
//     inStock: true,
//     rating: 4.4,
//   },
//   {
//     name: "Монітор",
//     category: "Електроніка",
//     price: 9800,
//     inStock: false,
//     rating: 4.9,
//   },
//   {
//     name: "Принтер",
//     category: "Офісна техніка",
//     price: 5600,
//     inStock: true,
//     rating: 4.3,
//   },
//   {
//     name: "Флешка",
//     category: "Носії інформації",
//     price: 700,
//     inStock: true,
//     rating: 4.2,
//   },
//   {
//     name: "Зовнішній SSD",
//     category: "Носії інформації",
//     price: 4300,
//     inStock: true,
//     rating: 4.8,
//   },
//   {
//     name: "Вебкамера",
//     category: "Аксесуари",
//     price: 2100,
//     inStock: false,
//     rating: 4.5,
//   },
// ];

// const productsId = products.map(product => {
//     return{
//        ...product,
//        id: nanoid(5)
//     } 
// })

// const usersInfo = []

// const formRef = document.querySelector("form");
// const listRef = document.querySelector(".js-list")

// formRef.addEventListener("submit", (evt)=>{
//     evt.preventDefault();
//     const data = {
//         id: nanoid(),
//         name: evt.currentTarget.elements[0].value,
//         email: evt.currentTarget.elements[1].value,
//         password: evt.currentTarget.elements[2].value,
//     }
//     usersInfo.push(data);
//     evt.currentTarget.reset();
// })

// function createUsers(array) {
//     const item = array.map(({id, name, email, password})=>{
//         return `<li id="${id}">
//         <h2>${name}</h2>
//         <p>${email}</p>
//         <p>${password}</p>
//         </li>`
//     }).join("");
//     listRef.insertAdjacentElement(item);
// }

// (async function() {
//   const data = [
//     { year: 2010, count: 10 },
//     { year: 2011, count: 20 },
//     { year: 2012, count: 15 },
//     { year: 2013, count: 25 },
//     { year: 2014, count: 22 },
//     { year: 2015, count: 30 },
//     { year: 2016, count: 28 },
//   ];

//   new Chart(
//     document.getElementById('acquisitions'),
//     {
//       type: 'bar',
//       data: {
//         labels: data.map(row => row.year),
//         datasets: [
//           {
//             label: 'Acquisitions by year',
//             data: data.map(row => row.count)
//           }
//         ]
//       }
//     }
//   );
//   const config = {
//   type: 'doughnut',
//   data: data,
// };
// })();

// const btnRef = document.querySelector(".open_modal");

// const instance = basicLightbox.create(`
//     <div class="modal">
//         <h1>This is a modal</h1>

//     </div>
// `)



// instance.show()

