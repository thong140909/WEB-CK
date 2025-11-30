// Khai báo biến (Sửa: Đổi tên biến giỏ hàng thành 'cart' để đồng nhất)
let nextButton = document.getElementById('next');
let prevButton = document.getElementById("prev");
let backButton = document.getElementById("back");
let seeMoreButtons = document.querySelectorAll('.see_more');
let carousel = document.querySelector('.container');
let box = document.querySelector('.box');
let listHTML = document.querySelector('.container .list');
let iconCart = document.querySelector('.iconCart');
let body = document.querySelector('body');
let closeCart = document.querySelector('.close');
let listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.listCart');
let iconCartSpan = document.querySelector('.iconCart span');

let listProducts = [];
let cart = [];

// ===================================
// Xử lý Nút 1: SIGN UP
// ===================================
// 1. Lấy phần tử có ID 'sign_up'
const button1 = document.getElementById('sign_up'); 

function chuyenTrang1() {
    // Đường dẫn tương đối: Chuyển vào thư mục 'sign_up' và mở file 'sign_up.html'
    window.location.href = 'sign_up/sign_up.html'; 
}

// 2. Lắng nghe sự kiện cho button1
if (button1) { // Kiểm tra button1 có tồn tại không
    button1.addEventListener('click', chuyenTrang1);
} else {
    console.error("Không tìm thấy phần tử HTML có ID: 'sign_up'");
}


// ===================================
// Xử lý Nút 2: LOGIN
// ===================================
// 1. Lấy phần tử có ID 'login'
const button2 = document.getElementById('login');

function chuyenTrang2() {
    // Đường dẫn tương đối: Chuyển vào thư mục 'login' và mở file 'login.html'
    window.location.href = 'login/login.html'; 
}

// 2. Lắng nghe sự kiện cho button2
if (button2) { // Kiểm tra button2 có tồn tại không
    button2.addEventListener('click', chuyenTrang2);
} else {
    console.error("Không tìm thấy phần tử HTML có ID: 'login'");
}
nextButton.onclick = function () {
    showSlider('next');
}
prevButton.onclick = function () {
    showSlider('prev');
}
let unAcceptClick;
const showSlider = (type) => {
    nextButton.style.pointerEvents = 'none';
    prevButton.style.pointerEvents = 'none';
    carousel.classList.remove('prev', 'next');
    let items = document.querySelectorAll('.container .list .item');
    if (type === 'next') {
        listHTML.appendChild(items[0]);
        carousel.classList.add('next');
    } else {
        let positionLast = items.length - 1;
        listHTML.prepend(items[positionLast]);
        carousel.classList.add('prev');
    }
    clearTimeout(unAcceptClick);
    unAcceptClick = setTimeout(() => {
        nextButton.style.pointerEvents = 'auto';
        prevButton.style.pointerEvents = 'auto';
    }, 2000)
}
seeMoreButtons.forEach(button => {
    button.onclick = function () {
        console.log('clickseemore')
        carousel.classList.add('showDetail');
        box.style.display = 'none'
    }
})
backButton.onclick = function () {
    carousel.classList.remove('showDetail');
    box.style.display = 'flex'
}


iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart')
})
closeCart.addEventListener('click', () => {
    body.classList.toggle('showCart')
})



const addDataToHTML = () => {
    listProductHTML.innerHTML = '';
    if (listProducts.length > 0) {
        listProducts.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');
            newProduct.dataset.id = product.id; 
            newProduct.innerHTML = ` <img src="${product.image}" alt="">
                <h2>${product.name}</h2>
                <div class="price">$${product.price.toLocaleString()}</div>
                <button class="addCart">Add To Cart</button>`;
            listProductHTML.appendChild(newProduct);
        });
    }

    listProductHTML.addEventListener('click', (event) => {
        let positionClick = event.target;
        if (positionClick.classList.contains('addCart')) {
            let product_id = positionClick.parentElement.dataset.id;
            addToCart(product_id);
        }
    })
}


const addCartToMemory = () => {
    // BỔ SUNG: Lưu giỏ hàng vào Local Storage
    localStorage.setItem('cart', JSON.stringify(cart));
}

const addToCart = (product_id) => {
    let positionThisProductInCart = cart.findIndex((value) => value.product_id == product_id);

    if (cart.length <= 0 || positionThisProductInCart < 0) {
        cart.push({
            product_id: product_id,
            quantity: 1
        });
    } else {
        cart[positionThisProductInCart].quantity = cart[positionThisProductInCart].quantity + 1;
    }

    addCartToHTML();
    addCartToMemory();
}



const addCartToHTML = () => {
    listCartHTML.innerHTML = '';
    let totalQuantity = 0;

    // Sửa lỗi: Lặp qua biến 'cart'
    if (cart.length > 0) {
        cart.forEach(item => { 
            totalQuantity = totalQuantity + item.quantity;
            let newCart = document.createElement('div');
            newCart.classList.add('item');
            newCart.dataset.id = item.product_id; // BỔ SUNG: Gắn ID để thao tác thay đổi số lượng

            let positionProduct = listProducts.findIndex((value) => value.id == item.product_id);
            let info = listProducts[positionProduct];

            // BỔ SUNG: Tính tổng tiền cho item
            let totalItemPrice = info.price * item.quantity;

            newCart.innerHTML = `
                <div class="image">
                    <img src="${info.image}">
                </div>
                <div class="name">
                    ${info.name}
                </div>
                <div class="totalPrice">$${totalItemPrice.toLocaleString()}</div>
                <div class="quantity">
                    <span class="minus">-</span>
                    <span>${item.quantity}</span>
                    <span class="plus">+</span>
                </div>
            `;
            listCartHTML.appendChild(newCart);
        });
    }
    // Cập nhật tổng số lượng trên icon cart
    iconCartSpan.innerText = totalQuantity;
}


listCartHTML.addEventListener('click', (event) => {
    let positionClick = event.target;
    if (positionClick.classList.contains('minus') || positionClick.classList.contains('plus')) {
        let product_id = positionClick.parentElement.parentElement.dataset.id;
        let type = 'minus';
        if (positionClick.classList.contains('plus')) {
            type = 'plus';
        }
        changeQuantity(product_id, type);
    }
})

const changeQuantity = (product_id, type) => {
    let positionThisProductInCart = cart.findIndex((value) => value.product_id == product_id);
    if (positionThisProductInCart >= 0) {
        switch (type) {
            case 'plus':
                cart[positionThisProductInCart].quantity = cart[positionThisProductInCart].quantity + 1;
                break;
            case 'minus':
                let valueChange = cart[positionThisProductInCart].quantity - 1;
                if (valueChange > 0) {
                    cart[positionThisProductInCart].quantity = valueChange;
                } else {
                    // Xóa sản phẩm khỏi giỏ hàng nếu số lượng về 0
                    cart.splice(positionThisProductInCart, 1);
                }
                break;
        }
    }
    addCartToMemory();
    addCartToHTML();
}


const initApp = () => {
    fetch('products.json')
        .then(response => response.json())
        .then(data => {
            listProducts = data;
            console.log(listProducts);
            addDataToHTML();

            // BỔ SUNG: Tải dữ liệu giỏ hàng từ Local Storage (nếu có)
            if (localStorage.getItem('cart')) {
                cart = JSON.parse(localStorage.getItem('cart'));
                addCartToHTML();
            }
        })
}
initApp();