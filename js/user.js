import { requireAuth } from './guards.js'
import { clearSession, getSession } from './session.js'
import { getOrders, createOrder, deleteOrder, editOrder } from './api.js'
import { dom } from './dom.js'

requireAuth('user')

const user = getSession()

const productInput = document.getElementById('product')
const ordersList = document.getElementById('orders')

document.getElementById('logout').addEventListener('click', () => {
  clearSession()
  location.href = 'index.html'
})

document.getElementById('addOrder').addEventListener('click', async () => {
  if (!productInput.value) return

  await createOrder({
    product: productInput.value,
    status: 'pendiente',
    userId: user.id
  })

  productInput.value = ''
  render()
})


async function render() {
  const orders = await getOrders()
  const myOrders = orders.filter(o => o.userId === user.id)
  const totalTasks = myOrders.length

  ordersList.innerHTML = ''
  myOrders.forEach(o => {
      const li = document.createElement('li')
  li.innerHTML = `

  <div class="listContainer"> 
     ${o.product} - ${o.status}
    <div class="buttonsContainer"> 
    <button class="edit-button">Edit</button>
    <button class="delete-button">Delete</button>
    </div>
  </div>
    
  `
  li.querySelector('.delete-button').addEventListener('click', async () => {
    await deleteOrder(o.id)
    render()
  })
  li.querySelector('.edit-button').addEventListener('click', async () => {
  const newProduct = prompt('Edit: ', o.product)
  if (newProduct) {
    await editOrder(o.id, newProduct)
    render()
  }
})
  ordersList.appendChild(li)
  })

  const taskCountElement = document.getElementById('taskNumber')
  taskCountElement.textContent = `You have ${totalTasks} tasks`
}

 
dom.profile.addEventListener('click', ()=>{

   dom.userCard.style.display = 'block'
   dom.background.style.display = 'block'

   dom.userName.textContent = `${user.email}`

})

dom.exit.addEventListener('click', () =>{
  dom.userCard.style.display = 'none'
  dom.background.style.display = 'none'
})


render()

