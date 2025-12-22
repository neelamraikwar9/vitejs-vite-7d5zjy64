import { createStore } from 'redux';   
import cartReducer from './cartReducer.js';

const store = createStore(cartReducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

store.subscribe(() => {
  console.log(store.getState());
  updateProductList();
  updateCartList();
  totalPrice();
});


const productInput = document.querySelector("#productInput");
const prodPrice = document.querySelector("#prodPrice");
const addProdBtn = document.querySelector("#addProdBtn"); 
const productList = document.querySelector("#productList");
const productsInCartList = document.querySelector("#productsInCartList");
const total = document.querySelector("#total");

const addProductAndPriceHandler = () => {

  const prodValue = productInput.value;
  const priceValue = prodPrice.value;

  if(prodValue && priceValue){
    store.dispatch({ type: "ADD_TO_PRODUCTLIST", payload: {name: prodValue, price: priceValue}});
  }
}

addProdBtn.addEventListener("click", addProductAndPriceHandler);


  //  const addToCartHandler = (index) => {
  //  store.dispatch({ type: "ADD_TO_CART", payload: index})
  //  }    adding window in the starting of the function below same fun. 

  window.addToCartHandler = (index) => {
  store.dispatch({ type: "ADD_TO_CART", payload: index});
   }

const updateProductList = () => {
  const state = store.getState();
  productList.innerHTML = state.products.map((prod, index) => {
    return `<li>${prod.name} - Rs. ${prod.price} <button onClick="addToCartHandler(${index})">Add to Cart</button></li>`
  }).join("");
}
updateProductList();

window.removeProductHandler = (index) => {
  store.dispatch({type: "REMOVE_FROM_CART", payload: index})
}


const updateCartList = () => {
  const state = store.getState();
  productsInCartList.innerHTML = state.cart.map((prod, index) => {
    return `<li>${prod.name} - Rs. ${prod.price} <button onClick="removeProductHandler(${index})">Remove</button></li>`
  }).join("");
}

updateCartList();

const totalPrice = () => {
  const state = store.getState();

  const cart = state.cart || [];

  const totalValue = cart.reduce((sum, item) => {
    return sum + Number(item.price);
  }, 0);

  total.innerHTML = `<strong>Total: </strong> Rs. ${totalValue}`;


  }




