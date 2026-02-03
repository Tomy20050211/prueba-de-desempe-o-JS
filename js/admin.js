import { requireAuth } from './guards.js'
import { clearSession } from './session.js'
import { getOrders, getUsers } from './api.js'


requireAuth('admin')

const list = document.getElementById('orders')

document.getElementById('logout').addEventListener('click', () => {
  clearSession()
  location.href = 'index.html'
})

async function render() {
  const orders = await getOrders()
  const users = await getUsers()

  list.innerHTML = ''

  orders.forEach(o => {
    const user = users.find(u => u.id === o.userId)

    list.innerHTML += `
        <div class="listContainer"> 
        ${o.product} - ${o.status}
          <p class="parraf">
            (<span class="usuario">
                      usuario:
               </span> ${user.email})
          </p>
           <div class="buttonsContainer"> 
    <button class="edit-button">Edit</button>
    <button class="delete-button">Delete</button>
    </div>
     
        </div>
    `
    
  })
}

render()
 