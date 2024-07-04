// import { existingUser } from "@/types/types";
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// type initialState = {
//   value: existingUser;
// };

// const initialState = {
//   value: {} as existingUser,
// } as initialState;

// export const auth = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logOut: () => {
//       return initialState;
//     },
//     logIn: (
//       state,
//       action: PayloadAction<{
//         username: string;
//         is_payment_done: boolean;
//       }>,
//     ) => {
//       return {
//         value: {
//           isAuth: true,
//           username: action.payload.username,
//           is_payment_done: action.payload.is_payment_done,
//         },
//       };
//     },
//   },
// });

// export const { logIn, logOut } = auth.actions;
// export default auth.reducer;
