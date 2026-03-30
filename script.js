const DATA = {
  men: [
    {id:1,name:'Gradient Graphic T-shirt',price:145,oldPrice:null,rating:3.5,image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['White','Pink','Purple'],sizes:['Small','Medium','Large','X-Large'],description:'A colorful graphic t-shirt that gives a bold casual look. Soft fabric, comfortable fit, and perfect for everyday wear.'},
    {id:2,name:'Polo with Tipping Details',price:180,oldPrice:null,rating:4.5,image:'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=700&q=80',style:'formal',section:'new',category:'shirts',colors:['Rose','White','Black'],sizes:['Small','Medium','Large'],description:'Clean polo styling with subtle tipping details. Great for smart casual and semi-formal occasions.'},
    {id:3,name:'Black Striped T-shirt',price:120,oldPrice:150,rating:5,image:'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['Black','White'],sizes:['Small','Medium','Large'],description:'A striped tee with contrast sleeves and a comfortable fit for daily outfits.'},
    {id:4,name:'Skinny Fit Jeans',price:240,oldPrice:260,rating:3.5,image:'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'jeans',colors:['Blue','Dark Blue'],sizes:['Small','Medium','Large','X-Large'],description:'Stretch denim jeans with a slim silhouette for a sharp everyday look.'},
    {id:5,name:'Checkered Shirt',price:180,oldPrice:null,rating:4.5,image:'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80',style:'party',section:'new',category:'shirts',colors:['Red','Blue'],sizes:['Small','Medium','Large'],description:'Classic checkered shirt made for casual gatherings and weekend styling.'},
    {id:6,name:'Sleeve Striped T-shirt',price:130,oldPrice:160,rating:4.5,image:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['Orange','Black'],sizes:['Small','Medium','Large'],description:'Bold sleeve stripe design with a lightweight soft feel.'},
    {id:7,name:'Vertical Striped Shirt',price:212,oldPrice:232,rating:5,image:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80',style:'formal',section:'top',category:'shirts',colors:['Green','White'],sizes:['Small','Medium','Large'],description:'Formal striped shirt with a premium finish and tailored feel.'},
    {id:8,name:'Courage Graphic T-shirt',price:145,oldPrice:null,rating:4,image:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80',style:'casual',section:'top',category:'t-shirts',colors:['Orange','White'],sizes:['Small','Medium','Large'],description:'Statement graphic t-shirt with standout color and relaxed comfort.'},
    {id:9,name:'Loose Fit Bermuda Shorts',price:80,oldPrice:null,rating:3,image:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'shorts',colors:['Blue'],sizes:['Small','Medium','Large'],description:'Loose fit shorts for movement and comfort through active days.'},
    {id:10,name:'Faded Skinny Jeans',price:210,oldPrice:null,rating:4.5,image:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80',style:'casual',section:'top',category:'jeans',colors:['Black'],sizes:['Medium','Large','X-Large'],description:'Dark skinny jeans with a modern fade treatment and versatile styling.'},
    {id:11,name:'Classic Hoodie',price:170,oldPrice:null,rating:4.2,image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'hoodie',colors:['Gray','Black'],sizes:['Medium','Large','X-Large'],description:'A classic hoodie built for layering, training, and casual comfort.'},
    {id:12,name:'Relaxed Joggers',price:110,oldPrice:140,rating:4.1,image:'https://images.unsplash.com/photo-1506629905607-d9dd13f1d07f?auto=format&fit=crop&w=700&q=80',style:'gym',section:'new',category:'pants',colors:['Gray','Black'],sizes:['Small','Medium','Large'],description:'Relaxed joggers with soft feel and athletic versatility.'}
  ],
  women: [
    {id:101,name:'Soft Pastel Tee',price:135,oldPrice:null,rating:4.4,image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['Pink','White'],sizes:['Small','Medium','Large'],description:'A soft pastel tee with flattering fit and easy styling.'},
    {id:102,name:'Elegant Blouse',price:190,oldPrice:220,rating:4.7,image:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80',style:'formal',section:'new',category:'shirts',colors:['White','Rose'],sizes:['Small','Medium','Large'],description:'Elegant blouse that works beautifully for office and formal settings.'},
    {id:103,name:'Striped Crop Top',price:115,oldPrice:null,rating:4.3,image:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80',style:'party',section:'new',category:'t-shirts',colors:['Black','White'],sizes:['Small','Medium'],description:'A trendy striped crop top designed for parties and streetwear looks.'},
    {id:104,name:'Blue Fit Jeans',price:230,oldPrice:260,rating:4.1,image:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'jeans',colors:['Blue'],sizes:['Small','Medium','Large'],description:'A flattering denim fit with an easy all-day feel.'},
    {id:105,name:'Checked Women Shirt',price:175,oldPrice:null,rating:4.5,image:'https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=700&q=80',style:'formal',section:'new',category:'shirts',colors:['Blue','White'],sizes:['Small','Medium','Large'],description:'A neat checked shirt with a sharp feminine finish.'},
    {id:106,name:'Orange Training Top',price:128,oldPrice:150,rating:4.2,image:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80',style:'gym',section:'new',category:'t-shirts',colors:['Orange','Black'],sizes:['Small','Medium','Large'],description:'Breathable activewear top for workouts and casual athleisure.'},
    {id:107,name:'Pleated Dress Shirt',price:210,oldPrice:null,rating:4.8,image:'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=80',style:'party',section:'top',category:'shirts',colors:['Beige','White'],sizes:['Small','Medium','Large'],description:'Sophisticated dress shirt with dressy structure and premium detailing.'},
    {id:108,name:'Graphic Oversized Tee',price:142,oldPrice:null,rating:4,image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80',style:'casual',section:'top',category:'t-shirts',colors:['White','Pink'],sizes:['Small','Medium','Large'],description:'Oversized graphic tee for relaxed styling and standout visuals.'},
    {id:109,name:'Women Bermuda Shorts',price:95,oldPrice:null,rating:3.8,image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'shorts',colors:['Blue'],sizes:['Small','Medium','Large'],description:'Casual active shorts with a clean versatile cut.'},
    {id:110,name:'Party Night Dress',price:260,oldPrice:310,rating:4.9,image:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80',style:'party',section:'top',category:'dress',colors:['Black','Red'],sizes:['Small','Medium','Large'],description:'A standout party dress for elevated evening looks.'},
    {id:111,name:'Women Hoodie',price:160,oldPrice:null,rating:4.2,image:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'hoodie',colors:['Gray','Rose'],sizes:['Medium','Large'],description:'Cozy hoodie for training days and relaxed streetwear.'},
    {id:112,name:'Casual Lounge Pants',price:118,oldPrice:140,rating:4.1,image:'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'pants',colors:['Beige','Cream'],sizes:['Small','Medium','Large'],description:'Relaxed lounge pants for soft comfort and easy casual dressing.'}
  ],
  kids: [
    {id:201,name:'Rainbow Kids Tee',price:75,oldPrice:null,rating:4.5,image:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['White','Rainbow'],sizes:['Small','Medium','Large'],description:'Colorful kids tee with fun energy and soft fabric.'},
    {id:202,name:'Mini Polo Shirt',price:90,oldPrice:null,rating:4.3,image:'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80',style:'formal',section:'new',category:'shirts',colors:['Blue','White'],sizes:['Small','Medium'],description:'A mini polo with smart clean style for young trendsetters.'},
    {id:203,name:'Striped Kids Tee',price:72,oldPrice:90,rating:4.8,image:'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'t-shirts',colors:['Black','White'],sizes:['Small','Medium'],description:'Comfortable striped tee with playful design and easy everyday wear.'},
    {id:204,name:'Kids Jeans',price:110,oldPrice:130,rating:4.1,image:'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'jeans',colors:['Blue'],sizes:['Small','Medium','Large'],description:'Durable kids denim for school, play, and weekends.'},
    {id:205,name:'Checked Mini Shirt',price:95,oldPrice:null,rating:4.4,image:'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80',style:'party',section:'new',category:'shirts',colors:['Red','Blue'],sizes:['Small','Medium'],description:'A fun checked shirt for dressed-up family occasions.'},
    {id:206,name:'Sporty Tee',price:82,oldPrice:100,rating:4.2,image:'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=700&q=80',style:'gym',section:'new',category:'t-shirts',colors:['Orange','Blue'],sizes:['Small','Medium'],description:'Sporty tee made for movement and all-day comfort.'},
    {id:207,name:'Mini Green Shirt',price:105,oldPrice:120,rating:4.7,image:'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80',style:'formal',section:'top',category:'shirts',colors:['Green','White'],sizes:['Small','Medium'],description:'A formal mini shirt with polished color and fit.'},
    {id:208,name:'Printed Fun Tee',price:78,oldPrice:null,rating:4,image:'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80',style:'party',section:'top',category:'t-shirts',colors:['White','Pink'],sizes:['Small','Medium'],description:'Printed tee with playful style and soft lightweight feel.'},
    {id:209,name:'Kids Shorts',price:68,oldPrice:null,rating:3.9,image:'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'shorts',colors:['Blue'],sizes:['Small','Medium'],description:'Easy movement shorts for active kids.'},
    {id:210,name:'Dark Kids Jeans',price:98,oldPrice:null,rating:4.3,image:'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=700&q=80',style:'casual',section:'top',category:'jeans',colors:['Dark Blue'],sizes:['Small','Medium'],description:'Dark-wash kids jeans with durable construction and clean styling.'},
    {id:211,name:'Kids Hoodie',price:88,oldPrice:null,rating:4.2,image:'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80',style:'gym',section:'top',category:'hoodie',colors:['Gray','Blue'],sizes:['Small','Medium'],description:'Soft hoodie for comfort during cooler days.'},
    {id:212,name:'Playtime Pants',price:70,oldPrice:85,rating:4,image:'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=700&q=80',style:'casual',section:'new',category:'pants',colors:['Gray','Blue'],sizes:['Small','Medium'],description:'Comfortable pants built for playtime and easy movement.'}
  ]
};

const STORAGE_KEY = 'shopco_cart';

function getParams(){ return new URLSearchParams(window.location.search); }
function getAudience(){ return getParams().get('audience') || 'men'; }
function getStyle(){ return getParams().get('style') || ''; }
function getSection(){ return getParams().get('section') || ''; }
function getPage(){ return parseInt(getParams().get('page') || '1', 10); }
function getProductId(){ return parseInt(getParams().get('id') || '0', 10); }
function stars(r){ const full = Math.round(r); return '★'.repeat(full) + '☆'.repeat(5-full); }
function discount(oldPrice, price){ return oldPrice ? Math.round((1 - price/oldPrice)*100) : 0; }
function titleCase(v){ return (v||'').split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' '); }
function formatMoney(v){ return `$${v}`; }
function getAllProducts(){ return Object.entries(DATA).flatMap(([audience, items]) => items.map(item => ({...item, audience}))); }
function findProduct(id, audience){
  const audienceItems = DATA[audience] || [];
  let found = audienceItems.find(p => p.id === id);
  if(found) return {...found, audience};
  found = getAllProducts().find(p => p.id === id);
  return found || null;
}
function getCart(){ try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; } }
function setCart(cart){ localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); updateCartCount(); }
function updateCartCount(){
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
}
function addToCart(product, quantity = 1, size = 'Large', color = ''){
  const cart = getCart();
  const chosenColor = color || (product.colors?.[0] || 'Default');
  const existing = cart.find(item => item.id === product.id && item.size === size && item.color === chosenColor);
  if(existing) existing.quantity += quantity;
  else cart.push({
    id: product.id,
    audience: product.audience,
    name: product.name,
    price: product.price,
    image: product.image,
    size,
    color: chosenColor,
    quantity
  });
  setCart(cart);
}
function updateCartItem(id, size, color, quantity){
  const cart = getCart();
  const item = cart.find(x => x.id === id && x.size === size && x.color === color);
  if(item){ item.quantity = Math.max(1, quantity); setCart(cart); }
}
function removeCartItem(id, size, color){ setCart(getCart().filter(x => !(x.id === id && x.size === size && x.color === color))); }

function productCardHTML(item){
  return `<div class="col-md-6 col-lg-4"><div class="product-card"><a class="product-link" href="product.html?id=${item.id}&audience=${item.audience || getAudience()}"><div class="product-image"><img src="${item.image}" alt="${item.name}"></div><h5 class="product-title">${item.name}</h5></a><div class="rating-row"><span class="stars">${stars(item.rating)}</span><span>${item.rating}/5</span></div><div class="price-row"><span class="new-price">$${item.price}</span>${item.oldPrice ? `<span class="old-price">$${item.oldPrice}</span><span class="discount-badge">-${discount(item.oldPrice,item.price)}%</span>` : ''}</div></div></div>`;
}

function initGlobal(){
  const close = document.getElementById('closeTopBar');
  const top = document.getElementById('topBar');
  if (close && top) close.onclick = ()=> top.style.display='none';

  const form = document.getElementById('newsletterForm');
  if(form){
    form.addEventListener('submit', e=>{e.preventDefault(); alert('Subscribed successfully'); form.reset();});
  }

  document.querySelectorAll('[data-shop-target]').forEach(link=>{
    link.addEventListener('click', e=>{
      e.preventDefault();
      window.location.href = `category.html?audience=${link.dataset.shopTarget}`;
    });
  });

  document.querySelectorAll('[data-style-target]').forEach(link=>{
    link.addEventListener('click', e=>{
      e.preventDefault();
      window.location.href = `category.html?style=${link.dataset.styleTarget}`;
    });
  });

  document.querySelectorAll('[data-section-target]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      window.location.href = `category.html?section=${btn.dataset.sectionTarget}`;
    });
  });

  updateCartCount();
}

function renderHome(){
  const audience = 'men';
  const data = DATA[audience].map(item => ({...item, audience}));
  const newContainer = document.getElementById('newArrivalsGrid');
  const topContainer = document.getElementById('topSellingGrid');
  if(newContainer) newContainer.innerHTML = data.filter(x=>x.section==='new').slice(0,4).map(productCardHTML).join('');
  if(topContainer) topContainer.innerHTML = data.filter(x=>x.section==='top').slice(0,4).map(productCardHTML).join('');

  const slider = document.getElementById('reviewSlider');
  const prev = document.getElementById('prevReview');
  const next = document.getElementById('nextReview');
  if(slider && prev && next){
    let pos = 0;
    function update(){ const mv = window.innerWidth < 768 ? 100 : 50; slider.style.transform = `translateX(-${pos*mv}%)`; }
    next.onclick = ()=>{ const max = 1; if(pos < max){pos++; update();} };
    prev.onclick = ()=>{ if(pos>0){pos--; update();} };
    window.addEventListener('resize', ()=>{pos=0; update();});
  }
}

function renderCategory(){
  const audience = getAudience();
  const style = getStyle();
  const section = getSection();
  const page = getPage();
  const perPage = 9;
  let products = [...(DATA[audience] || DATA.men)].map(item => ({...item, audience}));

  if(style) products = products.filter(p=>p.style === style);
  if(section) products = products.filter(p=>p.section === section);

  const title = document.getElementById('catalogTitle');
  const crumb = document.getElementById('catalogCrumb');
  const resultCount = document.getElementById('resultCount');
  const grid = document.getElementById('catalogGrid');
  const pageNumbers = document.getElementById('pageNumbers');
  const prevBtn = document.getElementById('prevPage');
  const nextBtn = document.getElementById('nextPage');

  let shownTitle = style ? titleCase(style) : titleCase(audience);
  if(section === 'new') shownTitle = 'New Arrivals';
  if(section === 'top') shownTitle = 'Top Selling';

  if(title) title.textContent = shownTitle;
  if(crumb) crumb.textContent = shownTitle;

  const totalPages = Math.max(1, Math.ceil(products.length / perPage));
  const safePage = Math.min(page, totalPages);
  if(resultCount) resultCount.textContent = `Showing ${Math.min((safePage-1)*perPage+1, products.length)}-${Math.min(safePage*perPage, products.length)} of ${products.length} Products`;
  const current = products.slice((safePage-1)*perPage, safePage*perPage);
  if(grid) grid.innerHTML = current.map(productCardHTML).join('');

  if(pageNumbers){
    let nums = '';
    for(let i=1;i<=totalPages;i++) nums += `<button class="${i===safePage?'active':''}" onclick="goToPage(${i})">${i}</button>`;
    pageNumbers.innerHTML = nums;
  }
  if(prevBtn) prevBtn.onclick = ()=> safePage>1 && goToPage(safePage-1);
  if(nextBtn) nextBtn.onclick = ()=> safePage<totalPages && goToPage(safePage+1);

  document.querySelectorAll('[data-filter-style]').forEach(el=>{
    el.onclick = ()=> { const p = new URLSearchParams(window.location.search); p.set('style', el.dataset.filterStyle); p.delete('section'); p.set('page', 1); window.location.search = p.toString(); };
  });
}

function goToPage(n){ const p = new URLSearchParams(window.location.search); p.set('page', n); window.location.search = p.toString(); }
window.goToPage = goToPage;

function initAuth(){
  const signInTab = document.getElementById('signInTab');
  const signUpTab = document.getElementById('signUpTab');
  const confirmWrap = document.getElementById('confirmWrap');
  const formTitle = document.getElementById('authFormTitle');
  const submitBtn = document.getElementById('authSubmit');
  const form = document.getElementById('authForm');
  if(!form) return;
  let mode = 'signup';
  const setMode = (m)=>{
    mode = m;
    const signUp = m === 'signup';
    signUpTab.classList.toggle('active', signUp);
    signUpTab.classList.toggle('btn-dark', signUp);
    signUpTab.classList.toggle('btn-outline-dark', !signUp);
    signInTab.classList.toggle('active', !signUp);
    signInTab.classList.toggle('btn-dark', !signUp);
    signInTab.classList.toggle('btn-outline-dark', signUp);
    confirmWrap.style.display = signUp ? 'block' : 'none';
    formTitle.textContent = signUp ? 'Create your account' : 'Welcome back';
    submitBtn.textContent = signUp ? 'Sign Up' : 'Sign In';
  };
  signUpTab.onclick = ()=> setMode('signup');
  signInTab.onclick = ()=> setMode('signin');
  form.addEventListener('submit', e=>{e.preventDefault(); alert(mode === 'signup' ? 'Signed up successfully' : 'Signed in successfully'); window.location.href='index.html';});
  if(new URLSearchParams(window.location.search).get('mode')==='signin') setMode('signin');
}

function renderProduct(){
  const audience = getAudience();
  const product = findProduct(getProductId(), audience);
  if(!product) return;
  const titleEl = document.getElementById('productName');
  const imgEl = document.getElementById('productMainImage');
  const thumbs = document.getElementById('productThumbs');
  const priceEl = document.getElementById('productPrice');
  const oldPriceEl = document.getElementById('productOldPrice');
  const discountEl = document.getElementById('productDiscount');
  const ratingEl = document.getElementById('productRating');
  const descEl = document.getElementById('productDescription');
  const crumbAudience = document.getElementById('productAudienceCrumb');
  const crumbCategory = document.getElementById('productCategoryCrumb');
  const quantityInput = document.getElementById('productQty');
  const addBtn = document.getElementById('addToCartBtn');
  const colorWrap = document.getElementById('productColors');
  const sizeWrap = document.getElementById('productSizes');
  const relatedWrap = document.getElementById('relatedProducts');

  titleEl.textContent = product.name;
  document.title = `SHOP.CO | ${product.name}`;
  imgEl.src = product.image;
  imgEl.alt = product.name;
  priceEl.textContent = formatMoney(product.price);
  ratingEl.innerHTML = `<span class="stars">${stars(product.rating)}</span> <span>${product.rating}/5</span>`;
  descEl.textContent = product.description;
  crumbAudience.textContent = titleCase(product.audience);
  crumbCategory.textContent = titleCase(product.category);
  if(product.oldPrice){ oldPriceEl.textContent = formatMoney(product.oldPrice); discountEl.textContent = `-${discount(product.oldPrice, product.price)}%`; }

  const thumbImages = [product.image, product.image, product.image];
  thumbs.innerHTML = thumbImages.map((img, idx) => `<button class="thumb-btn ${idx===0?'active':''}" data-thumb="${img}"><img src="${img}" alt="thumb"></button>`).join('');
  thumbs.querySelectorAll('[data-thumb]').forEach(btn => btn.onclick = ()=>{
    thumbs.querySelectorAll('.thumb-btn').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    imgEl.src = btn.dataset.thumb;
  });

  let selectedColor = product.colors?.[0] || 'Default';
  let selectedSize = product.sizes?.includes('Large') ? 'Large' : (product.sizes?.[0] || 'Medium');

  colorWrap.innerHTML = (product.colors || []).map((color, i) => `<button class="choice-dot ${i===0?'active':''}" data-color="${color}" title="${color}">${color.charAt(0)}</button>`).join('');
  sizeWrap.innerHTML = (product.sizes || []).map(size => `<button class="size-chip ${size===selectedSize?'active':''}" data-size="${size}">${size}</button>`).join('');

  colorWrap.querySelectorAll('[data-color]').forEach(btn => btn.onclick = ()=>{
    colorWrap.querySelectorAll('[data-color]').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    selectedColor = btn.dataset.color;
  });
  sizeWrap.querySelectorAll('[data-size]').forEach(btn => btn.onclick = ()=>{
    sizeWrap.querySelectorAll('[data-size]').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
  });

  document.getElementById('qtyMinus').onclick = ()=> quantityInput.value = Math.max(1, Number(quantityInput.value)-1);
  document.getElementById('qtyPlus').onclick = ()=> quantityInput.value = Number(quantityInput.value)+1;
  addBtn.onclick = ()=>{
    addToCart(product, Number(quantityInput.value), selectedSize, selectedColor);
    window.location.href = 'cart.html';
  };

  const reviews = [
    {name:'Samantha D.', text:'I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable.', date:'August 14, 2023'},
    {name:'Alex M.', text:'The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch.', date:'August 15, 2023'},
    {name:'Ethan R.', text:'This t-shirt is a must-have for anyone who appreciates good design.', date:'August 16, 2023'},
    {name:'Olivia P.', text:'It is stylish and easy to wear. The designer clearly paid attention to detail.', date:'August 17, 2023'},
    {name:'Liam K.', text:'Soft fabric and a look that stands out without trying too hard.', date:'August 18, 2023'},
    {name:'Ava H.', text:'Thoughtful layout and premium feel. I would definitely recommend it.', date:'August 19, 2023'}
  ];
  document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `<div class="col-md-6"><div class="review-card"><div class="d-flex justify-content-between"><div class="stars">★★★★★</div><i class="bi bi-three-dots"></i></div><h5>${r.name} <span class="verified"><i class="bi bi-patch-check-fill"></i></span></h5><p>${r.text}</p><small>Posted on ${r.date}</small></div></div>`).join('');

  const related = DATA[product.audience].filter(p => p.id !== product.id).slice(0,4).map(p => ({...p, audience: product.audience}));
  relatedWrap.innerHTML = related.map(productCardHTML).join('');
}

function renderCart(){
  const cart = getCart();
  const itemsWrap = document.getElementById('cartItems');
  const emptyWrap = document.getElementById('emptyCart');
  if(!itemsWrap) return;
  if(cart.length === 0){
    emptyWrap.classList.remove('d-none');
    itemsWrap.innerHTML = '';
  } else {
    emptyWrap.classList.add('d-none');
    itemsWrap.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
        <div class="cart-item-info">
          <div class="d-flex justify-content-between gap-3 align-items-start">
            <div>
              <a href="product.html?id=${item.id}&audience=${item.audience}" class="cart-item-name">${item.name}</a>
              <div class="cart-meta">Size: ${item.size}</div>
              <div class="cart-meta">Color: ${item.color}</div>
            </div>
            <button class="trash-btn" data-remove='${JSON.stringify({id:item.id,size:item.size,color:item.color})}'><i class="bi bi-trash3-fill"></i></button>
          </div>
          <div class="d-flex justify-content-between align-items-end mt-3 gap-3 flex-wrap">
            <div class="cart-item-price">${formatMoney(item.price)}</div>
            <div class="qty-control">
              <button data-qty-action="minus" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">−</button>
              <span>${item.quantity}</span>
              <button data-qty-action="plus" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  document.querySelectorAll('[data-remove]').forEach(btn => btn.onclick = ()=>{
    const data = JSON.parse(btn.dataset.remove);
    removeCartItem(data.id, data.size, data.color);
    renderCart();
  });
  document.querySelectorAll('[data-qty-action]').forEach(btn => btn.onclick = ()=>{
    const id = Number(btn.dataset.id);
    const size = btn.dataset.size;
    const color = btn.dataset.color;
    const item = getCart().find(x => x.id === id && x.size === size && x.color === color);
    if(!item) return;
    if(btn.dataset.qtyAction === 'minus'){
      if(item.quantity === 1) removeCartItem(id, size, color);
      else updateCartItem(id, size, color, item.quantity - 1);
    } else {
      updateCartItem(id, size, color, item.quantity + 1);
    }
    renderCart();
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * 0.2);
  const delivery = cart.length ? 15 : 0;
  const total = subtotal - discountAmount + delivery;
  document.getElementById('subtotal').textContent = formatMoney(subtotal);
  document.getElementById('discount').textContent = `-${formatMoney(discountAmount)}`;
  document.getElementById('delivery').textContent = formatMoney(delivery);
  document.getElementById('total').textContent = formatMoney(total);
}

document.addEventListener('DOMContentLoaded', ()=>{
  initGlobal();
  if(document.body.dataset.page === 'home') renderHome();
  if(document.body.dataset.page === 'category') renderCategory();
  if(document.body.dataset.page === 'auth') initAuth();
  if(document.body.dataset.page === 'product') renderProduct();
  if(document.body.dataset.page === 'cart') renderCart();
});
