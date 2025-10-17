import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';
import { SecondChild1 } from './second-child1/second-child1';
import { SecondChild2 } from './second-child2/second-child2';


import { Guard } from './guard'

const routes: Routes = [
  { path:  'First', canActivate:[Guard], component: First},
  { path: 'Second', component: Second, outlet: "Second",
    children: [
      {
        path: 'child1', component: SecondChild1
      },
      {
        path: 'child2', component: SecondChild2
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
