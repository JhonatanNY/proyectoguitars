import Header from "./components/Header"
import {db} from "./data/db"
import Guitar from "./components/Guitar"
import { useState, useEffect } from "react"

function App() {

    const initialCart = () => {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const [data] = useState(db)
    const [cart, setCart] = useState(initialCart)

    const MAX_ITEMS = 5
    const MIN_ITEMS = 1

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    },[cart])


    const removeFromCart = (id) => {
        let resultado = cart.filter(item => item.id !== id)
        setCart(resultado)
    }

    function addToCart(item){
      
        const itemExists = cart.findIndex(c => c.id === item.id)
        if(itemExists >= 0){
            if(cart[itemExists].quantity >= MAX_ITEMS) return
                console.log("Ya existe...")
                const updateCart = [ ...cart ]
                updateCart[itemExists] = {
                    ...updateCart[itemExists],
                    quantity : updateCart[itemExists].quantity + 1
                }       
                setCart(updateCart)
        } else{   
        
            console.log("no existe, agregando")
            const updateItem = { ...item }
            updateItem.quantity = 1         
            setCart([...cart, updateItem])
        }     

      
    }

    function increaseQuantity(id){
       const updateCart = cart.map(item => {
         if(item.id === id && item.quantity < MAX_ITEMS){
            return {
                ...item,
                quantity : item.quantity + 1
            }
         }
         return item
       })
       setCart(updateCart)
    }

    function decreaseQuantity(id){
       const updateCart = cart.map(item => {
         if(item.id === id && item.quantity > MIN_ITEMS){
            return {
                ...item,
                quantity : item.quantity - 1
            }
         }
         return item
       })
       setCart(updateCart)
    }

    function clearCart(){
        setCart([])
    }


  return (
    <>
    
    <Header clearCart = {clearCart} decreaseQuantity = {decreaseQuantity} increaseQuantity = {increaseQuantity} cart = {cart} removeFromCart = {removeFromCart}/>
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {data.map((guitarra) => (   
                <Guitar key={guitarra.id}
                        guitar = {guitarra}
                        addToCart={addToCart}
                        />        
            ))}
        </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
    </footer>

    </>
  )
}

export default App
