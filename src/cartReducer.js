const initialState = {
    products : [], 
    cart: [],
    // total: []
};

const cartReducer = (state = initialState, action) => {
    switch(action.type){
        case 'ADD_TO_PRODUCTLIST':
            console.log(state, "checkignstate")
            return {...state, products: [...state.products, action.payload], 
            };

        case 'ADD_TO_CART':
            // console.log(index, "dkljfdkljd");
            return {...state, cart: [...state.cart, state.products[action.payload]], 
                products: state.products.filter((prod, index) => index !== action.payload)
            };

        case 'REMOVE_FROM_CART':
            return {...state, cart: state.cart.filter((prod, index) => index !== action.payload)}; 

        // case 'Total_Price':
        //     return {...state, cart: [...state.cart, state.products[action.payload]], 
        //         // products: state.products.filter((prod, index) => index !== action.payload)
        //     };

        
               
        default:   
        return state
    }
}

export default cartReducer; 