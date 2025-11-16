// Shared utilities: cart, formatting
function saveCart(cart){
  localStorage.setItem('fs_cart', JSON.stringify(cart));
}
function loadCart(){
  try{
    return JSON.parse(localStorage.getItem('fs_cart')||'[]');
  }catch(e){
    return [];
  }
}
function addToCart(product){
  const cart = loadCart();
  const existing = cart.find(c=>c.id===product.id);
  if(existing){
    existing.qty++;
  }else{
    cart.push({...product, qty:1});
  }
  saveCart(cart);
  updateCartCount();
}
function updateCartCount(){
  const cart = loadCart();
  const cnt = cart.reduce((s,i)=>s+i.qty,0);
  const el = document.getElementById('cartCount');
  if(el) el.textContent = cnt;
}
function clearCart(){
  saveCart([]);
  updateCartCount();
}
function formatPrice(n){ return '৳ ' + Number(n).toFixed(2); }
window.addEventListener('load', updateCartCount);
