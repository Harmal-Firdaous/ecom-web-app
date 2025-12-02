import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Products} from './products/products';
import {Customers} from './customers/customers';
import {Orders} from './orders/orders';

const routes: Routes = [
  {
    path:"products", component : Products
  },
  {
    path:"customers", component : Customers
  },
  {
    path:"orders/:customerId", component : Orders
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
