

import { configureStore } from "@reduxjs/toolkit";
import AllReducers from "./Allreducer";


const store = configureStore({
    reducer : AllReducers,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['modal/setModalBody','modal/setIsOpen','modal/setModalData'],
        ignoredActionPaths:['modal.modalBody'],
        ignoredPaths: ['modal.modalBody'],
      },
    }),
})

export default store