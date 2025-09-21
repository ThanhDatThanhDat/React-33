import React from 'react'
import './App.css'
import ProductList from './components/ProductList'
import ShoppingCart from './components/ShoppingCart'

export default function App() {
  return (
    <div>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Document</title>
      <link rel="stylesheet" href="./css/style.css" />
      <link rel="stylesheet" href="./css/bootstrap.min.css" />
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="row">
          <ProductList></ProductList>
          <ShoppingCart></ShoppingCart>
        </div>
      </div>
    </div>
  )
}
