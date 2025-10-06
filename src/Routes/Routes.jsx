import React from 'react';

import { createBrowserRouter, Route } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';





export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch('bookData.json'),
        path: "/",
        Component: Home
      },
      {
        path: '/about',
        Component:About
      },
      {
        path:'/ReadList',
        loader: () => fetch('./bookData.json'),
        Component:ReadList
      },
      {
        path:'/BookDetails/:id',
        loader: () => fetch('./bookData.json'),
        Component:BookDetails
      }
    ]
  },
]);