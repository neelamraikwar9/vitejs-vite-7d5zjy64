import { createStore } from 'redux';   
import cookieReducer from './cookieReducer.js';

const store = createStore(cookieReducer);

store.subscribe(() => {
  console.log(store.getState())
  updateCookieCount();
});



// store.subscribe(() => updateCookieCount());

// store.dispatch({ type: 'cookies/added' });
// store.dispatch({ type: 'cookies/added' });
// store.dispatch({ type: 'cookies/removed' });


const addCookie = document.querySelector("#addCookie");
const removeCookie = document.querySelector("#removeCookie");
const cookieCount = document.querySelector("#cookieCount");


const addCookieHandler = () => {
  store.dispatch({type: "cookies/added"});   // whenever click happens on add cookie then we dispatch this action. 
}

const removeCookieHandler = () => {
store.dispatch({ type: 'cookies/removed' });
}



addCookie.addEventListener("click", addCookieHandler);
removeCookie.addEventListener("click",removeCookieHandler);

//we have to show update in the view ; 

const updateCookieCount = () => {
  const state = store.getState();
  cookieCount.textContent = state.value; // state. value is because our key name is vlaue;
}

updateCookieCount();












// const cookieCount = document.getElementById('cookieCount');
// const addCookie = document.getElementById('addCookie');
// const removeCookie = document.getElementById('removeCookie');

// const addCookieHandler = () => {
//   store.dispatch({ type: 'cookies/added' });
// };
// const removeCookieHandler = () => {
//   store.dispatch({ type: 'cookies/removed' });
// };

// addCookie.addEventListener('click', addCookieHandler);
// removeCookie.addEventListener('click', removeCookieHandler);

// function updateCookieCount() {                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
//   const state = store.getState();
//   cookieCount.textContent = state.value;
// }
