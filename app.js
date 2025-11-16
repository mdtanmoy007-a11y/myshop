// Frontend storefront logic
const productsEl = document.getElementById('products');
const productTpl = document.getElementById('productTpl');

async function fetchProducts(){
  const snapshot = await db.collection('products').orderBy('createdAt','desc').get();
  const docs = snapshot.docs.map(d=>({id:d.id, ...d.data()}));
  return docs;
}

function renderProducts(products){
  productsEl.innerHTML = '';
  products.forEach(p=>{
    const node = productTpl.content.cloneNode(true);
    node.querySelector('.product-image').src = p.imageURL || '';
    node.querySelector('.product-title').textContent = p.title;
    node.querySelector('.product-price').textContent = formatPrice(p.price || 0);
    const addBtn = node.querySelector('.addBtn');
    addBtn.addEventListener('click', ()=>{ addToCart({id:p.id, title:p.title, price:p.price, imageURL:p.imageURL}); alert('Added to cart'); });
    const buyBtn = node.querySelector('.buyBtn');
    buyBtn.addEventListener('click', ()=>{
      addToCart({id:p.id, title:p.title, price:p.price, imageURL:p.imageURL});
      showCheckout();
    });
    productsEl.appendChild(node);
  });
}

function showCheckout(){
  document.getElementById('checkoutSection').classList.remove('hidden');
  window.scrollTo({top: document.getElementById('checkoutSection').offsetTop, behavior: 'smooth'});
}

document.getElementById('cartBtn').addEventListener('click', (e)=>{
  e.preventDefault();
  showCheckout();
});

document.getElementById('orderForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const address = document.getElementById('address').value.trim();
  const cart = loadCart();
  if(!cart.length){ alert('Cart is empty'); return; }
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const order = {
    name, contact, address, cart, total, status: 'pending', createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  const ref = await db.collection('orders').add(order);
  clearCart();
  alert('Order placed. Order ID: ' + ref.id);
  document.getElementById('orderForm').reset();
  document.getElementById('checkoutSection').classList.add('hidden');
});

// initialize
fetchProducts().then(renderProducts).catch(err=>{ console.error(err); productsEl.innerHTML='<p class="text-red-500">Failed to load products.</p>' });
