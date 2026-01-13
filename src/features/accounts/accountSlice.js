import { createSlice } from "@reduxjs/toolkit";

const intitialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};
const accountslice = createSlice({
  name: "account",
  initialState: intitialStateAccount,
  reducers: {
    deposit(state, action) {
      state.balance += action.payload;
    },
    withdrawel(state, action) {
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(amount, purpose) {
        return {
          payload: { amount, purpose },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) return;
        state.loan += action.payload.amount;
        state.purpose = action.payload.purpose;
        state.balance += action.payload.amount;
      },
    },
    payLoan(state) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = "";
    },
  },
});
export const { withdrawel, requestLoan, payLoan } = accountslice.actions;
export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };
  return async function (dispatch, getstate) {
    dispatch({ type: "convertingCurrency" });
    const res = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${currency}&to=USD`
    );
    const data = await res.json();
    // console.log(data);
    const convertedAmount = data.rates.USD;
    // console.log(convertedAmount);

    dispatch({ type: "account/deposit", payload: convertedAmount });
  };
}
export default accountslice.reducer;
// export default function accountReducer(state = intitialStateAccount, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return {
//         ...state,
//         balance: state.balance + action.payload,
//         isLoading: false,
//       };
//     case "account/withdrawel":
//       return { ...state, balance: state.balance - action.payload };
//     case "account/loanRequest":
//       if (state.loan > 0) return state;
//       return {
//         ...state,
//         loan: action.payload.amount,
//         loanPurpose: action.payload.purpose,
//         balance: state.balance + action.payload.amount,
//       };
//     case "account/payLoan":
//       return {
//         ...state,
//         loan: 0,
//         loanPurpose: "",
//         balance: state.balance - state.loan,
//       };
//     case "convertingCurrency":
//       return { ...state, isLoading: true };
//     default:
//       return state;
//   }
// }
// export function deposit(amount, currency) {
//   if (currency === "USD") return { type: "account/deposit", payload: amount };
//   return async function (dispatch, getstate) {
//     dispatch({ type: "convertingCurrency" });
//     const res = await fetch(
//       `https://api.frankfurter.app/latest?amount=${amount}&from=${currency}&to=USD`
//     );
//     const data = await res.json();
//     // console.log(data);
//     const convertedAmount = data.rates.USD;
//     // console.log(convertedAmount);

//     dispatch({ type: "account/deposit", payload: convertedAmount });
//   };
// }
// export function withdrawel(amount) {
//   return { type: "account/withdrawel", payload: amount };
// }
// export function requestLoan(amount, purpose) {
//   return {
//     type: "account/loanRequest",
//     payload: { amount: amount, purpose: purpose },
//   };
// }
// export function payLoan() {
//   return { type: "account/payLoan" };
// }
