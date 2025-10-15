import { React, createContext, useContext, useReducer } from 'react'

const CartStateContext = createContext(); //React components (including providers) must start with uppercase letters.
const CartDispatchContext = createContext();

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD":
            return [...state, { id: action.id, name: action.name, price: action.price, qty: action.qty, size: action.size, img: action.img }]
        case "REMOVE":
            let arr = [...state]
            arr.splice(action.index, 1)
            return arr
        case "UPDATE":
            let arr2 = [...state]
            let ind = action.index
            let newQty = parseInt(arr2[ind].qty) + parseInt(action.qty);
            let newPrice = parseInt(arr2[ind].price) + parseInt(action.price);
            arr2[ind] = { id: action.id, name: action.name, price: newPrice, qty: newQty, size: action.size, img: action.img }
            return arr2;
        case "DROP":
            let emparr = []
            return emparr
        default:
            console.log("Error in reducer")
    }
}

export const CartProvider = ({ children }) => {

    const [state, dispatch] = useReducer(reducer, []);
    return (
        <CartDispatchContext.Provider value={dispatch}>
            <CartStateContext.Provider value={state}>
                {children}
            </CartStateContext.Provider>
        </CartDispatchContext.Provider>
    )
}

export const useCart = () => useContext(CartStateContext);
export const useDispatchCart = () => useContext(CartDispatchContext);