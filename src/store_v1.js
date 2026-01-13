import { act } from "react-dom/test-utils";
import { combineReducers, createStore } from "redux";

const intitialStateAccount = { balance: 0, loan: 0, loanPurpose: "" };
const intitialStateCustomer = { fullName: "", nationalID: "", createdAt: "" };
function accountReducer(state = intitialStateAccount, action) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.payload };
    case "account/withdrawel":
      return { ...state, balance: state.balance - action.payload };
    case "account/loanRequest":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };
    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    default:
      return state;
  }
}
function customerReducer(state = intitialStateCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateName":
      return { ...state, fullName: action.payload };
    default:
      return state;
  }
}
const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});
const store = createStore(rootReducer);
// console.log(store.getState());
// store.dispatch({ type: "account/deposit", payload: 500 });
// console.log(store.getState());
// store.dispatch({ type: "account/withdrawel", payload: 300 });
// console.log(store.getState());
// store.dispatch({
//   type: "account/loanRequest",
//   payload: { amount: 1000, purpose: "Buy a Car" },
// });
// console.log(store.getState());
// store.dispatch({ type: "account/payLoan" });
// console.log(store.getState());

function deposit(amount) {
  return { type: "account/deposit", payload: amount };
}
function withdrawel(amount) {
  return { type: "account/withdrawel", payload: amount };
}
function requestLoan(amount, purpose) {
  return {
    type: "account/loanRequest",
    payload: { amount: amount, purpose: purpose },
  };
}
function payLoan() {
  return { type: "account/payLoan" };
}

store.dispatch(deposit(5000));
console.log(store.getState());
store.dispatch(withdrawel(400));
console.log(store.getState());
store.dispatch(requestLoan(2000, "Buy a cheap car"));
console.log(store.getState());
store.dispatch(payLoan());
console.log(store.getState());

function createCustomer(fullName, nationalID) {
  return {
    type: "customer/createCustomer",
    payload: {
      fullName: fullName,
      nationalID: nationalID,
      createdAt: new Date().toISOString(),
    },
  };
}
function updateName(updateName) {
  return { type: "customer/updateName", payload: updateName };
}

store.dispatch(createCustomer("jonas", 343083434));
console.log(store.getState());
store.dispatch(updateName("hafiz Abdul Rehman"));
console.log(store.getState());
store.dispatch(requestLoan(10000, "Rent a house"));
console.log(store.getState());
