// Admin panel logic
const authArea = document.getElementById('authArea');
const panel = document.getElementById('panel');

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const logoutBtn = document.getElementById('logoutBtn');

const pTitle = document.getElementById('pTitle');
const pPrice = document.getElementById('pPrice');
const pImage = document.getElementById('pImage');
const pDesc = document.getElementById('pDesc');
const addProductBtn = document.getElementById('addProductBtn');

const productList = document.getElementById('productList');
const ordersList = document.getElementById('ordersList');

loginBtn.addEventListener('click', async ()=>{
  try{
    const userCred = await auth.signInWithEmailAndPassword(emailInput.value, passwordInput.value);
    checkAdmin(userCred.user);
  }catch(e){ alert('Login failed: '+e.message); }
});
signupBtn.addEventListener('click', async ()=>{
  try{
    const userCred = await auth.createUserWithEmailAndPassword(emailInput.value, passwordInput.value);
    alert('Account created. Now add this user UID to Firestore collection "admins" with {role:'admin'} to enable admin panel.');
  }catch(e){ alert('Signup failed: '+e.message); }
});
logoutBtn.addEventListener('click', ()=>{ auth.signOut(); location.reload(); });

async function checkAdmin(user){
  const doc = await db.collection('admins').doc(user.uid).get();
  if(!doc.exists){ alert('You are not an admin. Please add your UID to admins collection.'); auth.signOut(); return; }
  // show panel
  authArea.style.display = 'none';
  panel.classList.remove('hidden');
  loadProducts();
  loadOrders();
}

auth.onAuthStateChanged(user=>{
  if(user) checkAdmin(user);
});

addProductBtn.addEventListener('click', async ()=>{
  const title = pTitle.value.trim();
  const price = Number(pPrice.value);
  const desc = pDesc.value.trim();
  if(!title || !price){ alert('Provide title and price'); return; }
  let imageURL = '';
  if(pImage.files && pImage.files[0]){
    const file = pImage.files[0];
    const path = 'products/' + Date.now() + '_' + file.name;
    const snap = await storage.ref(path).put(file);
    imageURL = await snap.ref.getDownloadURL();
  }
  const doc = {
    title, price, description: desc, imageURL, createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  await db.collection('products').add(doc);
  alert('Product added');
  pTitle.value=''; pPrice.value=''; pDesc.value=''; pImage.value='';
  loadProducts();
});

async function loadProducts(){
  productList.innerHTML = '';
  const snap = await db.collection('products').orderBy('createdAt','desc').get();
  snap.docs.forEach(d=>{
    const p = {id:d.id, ...d.data()};
    const el = document.createElement('div');
    el.className='p-3 border rounded flex justify-between items-center';
    el.innerHTML = `<div><strong>${p.title}</strong><div class="text-sm">${p.description||''}</div></div>
                    <div class="flex gap-2"><button data-id="${p.id}" class="editBtn bg-yellow-400 px-2 py-1 rounded">Edit</button>
                    <button data-id="${p.id}" class="delBtn bg-red-500 px-2 py-1 text-white rounded">Delete</button></div>`;
    productList.appendChild(el);
  });
  document.querySelectorAll('.delBtn').forEach(b=>{
    b.addEventListener('click', async (e)=>{
      const id = e.target.dataset.id;
      if(confirm('Delete product?')){ await db.collection('products').doc(id).delete(); loadProducts(); }
    });
  });
}

async function loadOrders(){
  ordersList.innerHTML = '';
  const snap = await db.collection('orders').orderBy('createdAt','desc').get();
  snap.docs.forEach(d=>{
    const o = {id:d.id, ...d.data()};
    const el = document.createElement('div');
    el.className='p-3 border rounded';
    el.innerHTML = `<div class="flex justify-between"><div>
      <strong>Order ${o.id}</strong>
      <div class="text-sm">Name: ${o.name} | Contact: ${o.contact}</div>
      <div class="text-sm">Total: ৳ ${ (o.total||0).toFixed(2) } | Status: ${o.status}</div>
      <div class="text-sm">Items: ${ (o.cart||[]).map(i=>i.title+' x'+i.qty).join(', ') }</div>
    </div>
    <div><button data-id="${o.id}" class="markBtn bg-green-600 text-white px-2 py-1 rounded">Mark Done</button></div></div>`;
    ordersList.appendChild(el);
  });
  document.querySelectorAll('.markBtn').forEach(b=>{
    b.addEventListener('click', async (e)=>{
      const id = e.target.dataset.id;
      await db.collection('orders').doc(id).update({status:'done'});
      loadOrders();
    });
  });
}
