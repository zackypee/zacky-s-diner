import { menuArray } from "./data";

let orderArr = []
const paymentForm = document.getElementById('payment-form')


function getMenuHtml() {
  const menuList = menuArray.map((menu) => {
    return `
        <div class="first-card">
          <div id='${menu.id}' class="first-child">
            <img src="images/${menu.image}" alt="${menu.name}" class="item-image" />
            <div class="item-details">
              <p class="first-p">${menu.name}</p>
              <p class="second-p">${menu.ingredients.join(',')}</p>
              <p class="third-p">${menu.price}</p>
            </div>
          </div>
          <button type="button" class="add-button" data-add = "${menu.id}"><i class="fa-solid fa-plus"></i></button>
        </div>
        `
  })
  return menuList.join('')
}



function renderOrderlistHtml(items) {
  const orderListHtml = items.map((item) => {
    return `
        <div class="first-order">
              <div class="order-details">
                <p>${item.name}</p>
                <button id="remove-btn" class="remove-btn" data-remove="${item.id}">remove</button>
              </div>
              <span id="item-price">${item.price}</span>
            </div>
        `
  }
  ).join('');
  return orderListHtml
}



function getTotalPrice(itemArr) {
  const itemPrice = itemArr.map((prices) => {
    return prices.price
  })
  const totalItemPrice = itemPrice.reduce((total, currentPrice) => {
    return total + currentPrice
  }, 0)
  return totalItemPrice
}


function handleAddToOrder(e) {
  const button = e.target.closest('button')
  if (!button) return

  if (button.classList.contains('remove-btn')) {
    handleRemoveItem(button)
    document.getElementById('order-list').innerHTML = renderOrderlistHtml(orderArr)
    document.getElementById('total-price').textContent = getTotalPrice(orderArr)
    if (orderArr.length === 0) {
      document.getElementById('order-container').style.display = 'none'
    }
    return
  }
  if (!button.dataset.add) return

  const clickedItem = menuArray.filter(function (menu) {
    return button.dataset.add === menu.id.toString()
  })
  orderArr.push(clickedItem[0])
  document.getElementById('order-container').style.display = 'block'
  document.getElementById('order-list').innerHTML = (renderOrderlistHtml(orderArr))
  document.getElementById('total-price').textContent = (getTotalPrice(orderArr))
}

function handleRemoveItem(itemClicked) {
  orderArr = orderArr.filter((orderItem) => {
    return orderItem.id.toString() !== itemClicked.dataset.remove
  })
}

document.getElementById('order-complete-btn').addEventListener('click', (e) => {
  e.preventDefault()
  document.getElementById('modal').style.display = 'flex'
})



paymentForm.addEventListener('submit', (e) => {
  e.preventDefault()
  getFormDetails(paymentForm)
  document.getElementById('modal').style.display = 'none'
  const name = getFormDetails(paymentForm)
  document.getElementById('order-container').innerHTML = `
  <div id="message">
      <p>Thanks, ${name}! your order is on its way!</p>
    </div>
  `
})
function getFormDetails(formData) {
  const paymentFormData = new FormData(formData)
  const name = paymentFormData.get('name')
  const card = paymentFormData.get('card')
  const cvv = paymentFormData.get('cvv')
  return name
}





document.addEventListener('click', handleAddToOrder)

document.getElementById('container').innerHTML = getMenuHtml()
