// Menu Data Array Object
let menu = [
  {
    name: "Zinger Burger",
    price: 500,
    despcription: `     A crispy, golden-fried chicken fillet served inside a soft toasted
              bun, layered with fresh lettuce, creamy mayo, and the perfect
              blend of spices. A classic Zinger Burger that delivers crunch,
              flavor, and satisfaction in every bite.`,
    img: "https://fillicafepk.com/wp-content/uploads/2023/12/zinger-burgerpsd-450x450.jpg",
    category: "lunch",
  },
  {
    name: "Club Sandwich",
    price: 350,
    despcription: `   A triple-layered sandwich filled with tender chicken, crispy lettuce, fresh vegetables, creamy mayo, and perfectly toasted bread. A hearty and satisfying classic.`,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-HFdawHKMhQLoSFaMVl3K_0p73H5c-h-kL_mvH_GdDVEcV61HBd9PU3CiQ0HHNU8s31qDWPcIz10PHjCX1Ww32vLKFV2GOt5FLgTCrQzS&s=10",
    category: "lunch",
  },
  {
    name: "Biryani",
    price: 150,
    despcription: `   A triple-layered sandwich filled with tender chicken, crispy lettuce, fresh vegetables, creamy mayo, and perfectly toasted bread. A hearty and satisfying classic.`,
    img: "https://www.masala.tv/wp-content/uploads/2021/05/KARACHI-BEEF-BIRYANI-lazzat-scaled.jpg",
    category: "lunch",
  },
  {
    name: "Chai",
    price: 50,
    despcription: `A warm, aromatic cup of strong black tea brewed with milk, sugar, and spices. Comforting and perfect for any time of day.`,
    img: "https://ikneadtoeat.com/wp-content/uploads/2019/01/Masala-Chai-Recipe-1.jpg",
    category: "breakfast",
  },
  {
    name: "Halwa Puri",
    price: 50,
    despcription: `A sweet and savory breakfast delight: crispy puris served with warm, soft suji halwa and mildly spiced chana. A complete traditional treat.`,
    img: "https://ikneadtoeat.com/wp-content/uploads/2019/09/Poori-Recipe-3.jpg",
    category: "breakfast",
  },
  {
    name: "Paratha",
    price: 50,
    despcription: `A flaky, golden, pan-fried flatbread with a soft inside and crisp outer layers. Perfect with chai or any desi meal.`,
    img: "data:image/jpeg;base64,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",
    category: "breakfast",
  },
  {
    name: "Oreo Milk Shake",
    price: 800,
    despcription: `Thick, creamy, and loaded with crushed Oreo cookies — blended with cold milk and vanilla ice cream for a rich chocolatey flavor.`,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB6D17qtlr1DOisCc_8LJtmUIZt1xVhDZwg&s",
    category: "shake",
  },
  {
    name: "Salad",
    price: 250,
    despcription: `A refreshing mix of crisp vegetables served with a light dressing. Simple, healthy, and the perfect side to any meal.`,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfde7oE9PpKZ81Ipl2ifqnN8C_97-O6UMcGg&s",
    category: "lunch",
  },
  {
    name: "Strawberry Milkshake",
    price: 750,
    despcription: `A refreshing mix of crisp vegetables served with a light dressing. Simple, healthy, and the perfect side to any meal.`,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX0q21bTAlRk1F1lsTxV9oup7gk9yJ-3xcng&s",
    category: "shake",
  },
];

// button element
let allbtn = document.getElementById("all-btn");
let breakfastbtn = document.getElementById("breakfast");
let lunchbtn = document.getElementById("lunch-btn");
let shakebtn = document.getElementById("shake-btn");
let searchBar = document.getElementById("search-inp") ;
let stBtn = document.getElementById("s-btn");
// global container
let menuContainer = document.getElementById("menu");

let rMenu = (category) => {
  let filterItem = menu
    .filter((item) => {
      console.log(item);
      if (category) {
        return item.category == category;
      } else {
        return true;
      }
    })
    .map((item) => {
      return `
             <div class="card">
             <div class="left">
               <img
                 src="${item.img}"
                 alt="food pic"
                 class="food-img"
               />
             </div>
             <div class="right">
               <div class="text-pr">
                 <h2 class="food-name">${item.name}</h2>
                 <h3 class="food-price">${item.price}</h3>
               </div>
               <p class="despcri">
           ${item.despcription}
               </p>
              </div>
         </div>
       `;
    });
  menuContainer.innerHTML = filterItem;
};
function searchHandler(){
let filterItem = menu.find((item) => item.name.toLowerCase() == searchBar.value.toLowerCase())
if(!filterItem){
    menuContainer.innerHTML= "<h1>Opps! Not Found...</h1>"

}
let cardHtml =`
             <div class="card">
             <div class="left">
               <img
                 src="${filterItem.img}"
                 alt="food pic"
                 class="food-img"
               />
             </div>
             <div class="right">
               <div class="text-pr">
                 <h2 class="food-name">${filterItem.name}</h2>
                 <h3 class="food-price">${filterItem.price}</h3>
               </div>
               <p class="despcri">
           ${filterItem.despcription}
               </p>
              </div>
         </div>

`
menuContainer.innerHTML = cardHtml
}


allbtn.addEventListener("click", () => rMenu());
lunchbtn.addEventListener("click", () => rMenu("lunch"));
breakfastbtn.addEventListener("click", () => rMenu("breakfast"));
shakebtn.addEventListener("click", () => rMenu("shake"));
stBtn.addEventListener("click",() => searchHandler())


// let returnItem = menu.map((item) => {
//  return `
//       <div class="card">
//               <div class="left">
//                 <img
//                   src="${item.img}"
//                   alt="food pic"
//                   class="food-img"
//                 />
//               </div>
//               <div class="right">
//                 <div class="text-pr">
//                   <h2 class="food-name">${item.name}</h2>
//                   <h3 class="food-price">${item.price}</h3>
//                 </div>
//                 <p class="despcri">
//             ${item.despcription}
//                 </p>
//               </div>
//             </div>
//     `
//     console.log(returnItem)

// })
// menuContainer.innerHTML = returnItem.join('')
