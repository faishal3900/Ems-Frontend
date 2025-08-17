// src/store/store.js

import { configureStore } from '@reduxjs/toolkit';
import postReducer from '../store/PostSlice';

const store = configureStore({
  reducer: {
    post: postReducer,
  },
});

export default store;
