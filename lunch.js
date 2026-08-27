const MENU = [
  { id:1, name:'Meals',            emoji:'🍱', cat:'meals', price:120, veg:true  },
  { id:2, name:'Veg Biriyani',     emoji:'🍛', cat:'meals', price:110, veg:true  },
  { id:3, name:'Chicken Biriyani', emoji:'🍗', cat:'meals', price:150, veg:false },
  { id:4, name:'Mutton Biriyani',  emoji:'🥩', cat:'meals', price:180, veg:false },
  { id:5, name:'Veg Fried Rice',   emoji:'🍚', cat:'rice',  price:90,  veg:true  },
  { id:6, name:'Egg Fried Rice',   emoji:'🍳', cat:'rice',  price:100, veg:false },
  { id:7, name:'Veg Noodles',      emoji:'🍜', cat:'rice',  price:90,  veg:true  },
];

function buildGrid(cat) {
  const grid = document.getElementById('menuGrid');
  const items = cat === 'all' ? MENU : MENU.filter(i => i.cat === cat);
  grid.innerHTML = items.map(item => {
    const dotClass = item.veg ? 'veg-dot' : 'nonveg-dot';
    const cardClass = !item.veg ? 'non-veg' : '';
    return `
      <div class="card ${cardClass}">
        <div class="card-left">
          <span class="card-emoji">${item.emoji}</span>
          <div class="card-name">${item.name}</div>
          <div class="card-meta">
            <span class="${dotClass}"></span>
            <span class="card-price">₹${item.price}</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

function filterCat(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildGrid(cat);
}

buildGrid('all');