const MENU = [
  { id:1, name:'Idli',             emoji:'🫓', cat:'tiffin', price:40, veg:true  },
  { id:2, name:'Chapatti',         emoji:'🫓', cat:'tiffin', price:40, veg:true  },
  { id:3, name:'Poori',            emoji:'🫔', cat:'tiffin', price:45, veg:true  },
  { id:4, name:'Idiappam',         emoji:'🧆', cat:'tiffin', price:50, veg:true  },
  { id:5, name:'Dosa',             emoji:'🥞', cat:'dosa',   price:60, veg:true  },
  { id:6, name:'Ghee Roast',       emoji:'✨', cat:'dosa',   price:90, veg:true  },
  { id:7, name:'Paper Roast',      emoji:'📜', cat:'dosa',   price:80, veg:true  },
  { id:8, name:'Parota',           emoji:'🫓', cat:'parota', price:55, veg:true  },
  { id:9, name:'Veechu Parota',    emoji:'🌀', cat:'parota', price:55, veg:true  },
  { id:10,name:'Egg Kothu Parota', emoji:'🍳', cat:'parota', price:95, veg:false },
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