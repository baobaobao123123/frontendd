//class sản phẩm
class Product {
    constructor(id, name, price, image, category, hot, description) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
        this.category = category;
        this.hot = hot;
        this.description = description;
    }
    render() {
        return `
                        <div class="product">
                            <img src="${this.image}">
                            <a href="detail.html?id=${this.id}" >Chi tiết sản phẩm </a>
                            <h4>${this.name}</h4>
                            <p>Giá: ${this.price.toLocaleString("vi-VN")} vn₫</p>

                        </div>
                `
    }
    renderDetail() {
        return `
        <div class="product-detail-card">
        <img src="${this.image}" >
        <div>
            <h2>${this.name}</h2>
            <p>Giá 💰: ${this.price.toLocaleString("vi-VN")} vn₫</p>
            <span>${this.description || "Mô tả sản phẩm"}</span>
            <button id ="addCartBtn" productId = "${this.id}">
            Thêm vào giỏ
            </button>
        </div>
    </div>
        `
    }

}

//show trang chủ
const productHot = document.getElementById('product-hot');
const productLaptop = document.getElementById('product-laptop');
const productDienThoai = document.getElementById('product-dienthoai');
if (productHot) {
    fetch(`https://my-json-server.typicode.com/baobaobao123123/backenddbJson/products`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const dataHot = data.filter(p => p.hot == true);
            const dataLaptop = data.filter(p => p.category === "laptop");
            const dataPhone = data.filter(p => p.category === "điện thoại");
            //Show sản phẩm nổi bật
            renderProduct(dataHot, productHot)
            //show sản phẩm laptop
            renderProduct(dataLaptop, productLaptop)
            //show sản phẩm điện thoại
            renderProduct(dataPhone, productDienThoai);
        });
}

    // Lọc theo danh mục
    const filterButtons = document.querySelectorAll(".filter button");
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                filterButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const category = btn.dataset.category;
                let filtered = allProductsData;
                if (category) {
                    filtered = allProductsData.filter(p => p.category === category);
                }
                renderProduct(filtered, productAll);
            });
        });
    }

//Show trang sản phẩm
const productAll = document.getElementById('all-product');
const searchInput = document.getElementById('search-input');
const sortPrice = document.getElementById('sort-price');
let allProductsData = [];
if (productAll) {
    fetch(`https://my-json-server.typicode.com/baobaobao123123/backenddbJson/products`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            renderProduct(data, productAll);
            allProductsData = data;
        });
    if(searchInput){
        searchInput.addEventListener('input',(e)=>{
            const keyword = e.target.value.toLowerCase();
            const filteredProducts= allProductsData.filter(
                p=>p.name.toLowerCase().includes(keyword));
            renderProduct(filteredProducts,productAll );
        })  
    }
    if(sortPrice){
        sortPrice.addEventListener('change',(e)=>{
            // alert(e.target.value);
            if(e.target.value==="asc"){
                allProductsData.sort((a,b)=>a.price-b.price);
            } else if(e.target.value==='desc'){
                allProductsData.sort((a,b)=>b.price-a.price);
            }
            renderProduct(allProductsData,productAll);
        })
    }
}

const renderProduct = (array, theDiv) => {
    let html = "";
    array.forEach((item) => {
        const product = new Product(
            item.id,
            item.name,
            item.price,
            item.image,
            item.category,
            item.hot,
            item.description
        )
        html += product.render();
    })
    theDiv.innerHTML = html;
}
//Trang chi tiết 
const productDetailDiv = document.getElementById('product-detail');
if(productDetailDiv){

    const urlParams = new URLSearchParams(window.location.search);
    const id= urlParams.get('id');
    
    fetch(`http://localhost:3000/products/${id}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const product = new Product(
                data.id,
                data.name,
                data.price,
                data.image,
                data.category,
                data.hot,
                data.description
            )
            productDetailDiv.innerHTML=product.renderDetail();
        });

}


// Class Cart 
class Cart {
constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
}

addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id);
    if (existingItem) {
    existingItem.quantity += 1;
    } else {
    this.items.push({
        ...product,
        quantity: 1
    });
    }
    this._save();
}

_save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
}

  // Tính tổng tiền
getTotal() {
    return this.items.reduce((total, item) => {
    const prod = item.product ? item.product : item;
    const price = prod?.price || 0;
    const qty = item.quantity || 1;
      return total + price * qty;
    }, 0);
}

  // Cập nhật số lượng 
updateQuantityAt(index, delta) {
    if (!this.items[index]) return;
    this.items[index].quantity = (this.items[index].quantity || 1) + delta;
    if (this.items[index].quantity <= 0) {
    this.items.splice(index, 1);
    }
    this._save();
}

  // Xóa theo index
removeAt(index) {
    if (this.items[index]) {
    this.items.splice(index, 1);
    this._save();
    }
}

  // Render dưới dạng table
render() {
    if (this.items.length === 0) {
    return `<h3 style="text-align:center; margin:30px 0;">Hết hàng-Hết tiền 😢😢😢</h3>`;
    }

    let html = `
    <h2 style="text-align:center; margin:20px 0;">Giỏ hàng</h2>
    <table class="cart-table" style="width:90%; margin:0 auto; border-collapse:collapse;">
        <tr style="background:#f2f2f2;">
        <th style="padding:10px;">Hình</th>
        <th style="padding:10px;">Sản phẩm</th>
        <th style="padding:10px;">Giá</th>
        <th style="padding:10px;">Số lượng</th>
        <th style="padding:10px;">Thành tiền</th>
        <th style="padding:10px;">Hành động</th>
        </tr>
    `;

    this.items.forEach((item, index) => {
    const p = item.product ? item.product : item;
    const name = p?.name || "Không tên";
    const price = p?.price || 0;
    const image = p?.image || "img/no-image.png";
    const qty = item.quantity || 1;
      const subtotal = price * qty;

    html += `
        <tr>
        <td style="padding:10px;"><img src="${image}" alt="${name}" style="width:80px;height:80px;object-fit:cover;border-radius:6px;"></td>
        <td style="padding:10px;text-align:left">${name}</td>
        <td style="padding:10px">${price.toLocaleString('vi-VN')} ₫</td>
        <td style="padding:10px">
            <button onclick="changeQuantity(${index}, -1)" style="padding:4px 8px;">-</button>
            <span style="margin:0 8px;">${qty}</span>
            <button onclick="changeQuantity(${index}, 1)" style="padding:4px 8px;">+</button>
        </td>
        <td style="padding:10px">${subtotal.toLocaleString('vi-VN')} ₫</td>
        <td style="padding:10px"><button onclick="removeItem(${index})" style="background:crimson;color:white;padding:6px 8px;border:none;border-radius:4px;cursor:pointer;">Xóa</button></td>
        </tr>
    `;
    });

    html += `
    </table>
    <div style="width:90%; margin:18px auto 50px; text-align:right; font-size:1.15em;">
        Tổng cộng: <strong>${this.getTotal().toLocaleString('vi-VN')} ₫</strong>
        <button onclick="checkout()" style="margin-left:16px;padding:8px 14px;background:#28a745;color:white;border:none;border-radius:6px;cursor:pointer;">Thanh toán</button>
    </div>
    `;

    return html;
}
}

// Tạo gio hàng 
const cart = new Cart();

// Sự kiện nút  thêm vào giỏ
document.addEventListener('click', function (e) {
if (e.target && e.target.id === 'addCartBtn') {
    const productId = e.target.getAttribute('productId');
    fetch(`http://localhost:3000/products/${productId}`)
    .then(response => response.json())
    .then(item => {
        const product = new Product(
        item.id,
        item.name,
        item.price,
        item.image,
        item.category,
        item.hot,
        item.description
        );
        cart.addItem(product);
        updateCartHeader();
    })
    .catch(err => console.error('fetch product failed', err));
}
});

// Gán header tự tạo vào body
const header = document.createElement('header');
header.innerHTML = `
    <h1>SHOPee</h1>
    <nav>
        <a href="index.html">Trang chủ</a>
        <a href="products.html">Sản phẩm</a>
        <a href="cart.html">Giỏ hàng (${cart.items.length})</a>
    </nav>
`;
document.body.prepend(header);

// Hàm cập nhật số lượng trên header
function updateCartHeader() {
  const cartLink = document.querySelector('header nav a[href="cart.html"]');
  if (cartLink) cartLink.textContent = `Giỏ hàng (${cart.items.length})`;
}

// Render trang giỏ hàng 
function renderCartPage() {
  const cartPage = document.getElementById('cart-page');
  if (!cartPage) return;
  cartPage.innerHTML = cart.render();
  updateCartHeader();
}

// Các hàm thay đổi số lượng, xóa, thanh toán
window.changeQuantity = function(index, delta) {
  cart.updateQuantityAt(index, delta);
  renderCartPage();
};

window.removeItem = function(index) {
  if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
    cart.removeAt(index);
    renderCartPage();
  }
};

window.checkout = function() {
  if (cart.items.length === 0) {
    alert('Giỏ hàng trống!');
    return;
  }
  if (!confirm('Xác nhận thanh toán?')) return;
  // fake thanh toán
  alert('Thanh toán thành công 🎉');
  localStorage.removeItem('cart');
  cart.items = [];
  renderCartPage();
  updateCartHeader();
};

// Khi load trang cart.html gọi renderCartPage()
document.addEventListener('DOMContentLoaded', function() {
  renderCartPage();
});


