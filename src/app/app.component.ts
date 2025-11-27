import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ISelectOption, MultiSelectDropdownComponent } from './features/multi-select-dropdown/multi-select-dropdown.component';
import { UsersComponent } from "./features/users/users.component";
import { VirtualListComponent } from './features/virtual-list/virtual-list.component';
import { LoaderComponent } from "./shared/components/loader/loader.component";
import { CommonModule } from '@angular/common';
import { ChildComponent } from "./features/child/child.component";
import { ProductsComponent } from "./features/products/products.component";

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, LoaderComponent, UsersComponent, VirtualListComponent, MultiSelectDropdownComponent, ChildComponent, ProductsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Angular_scenarios';
  parentData = { name: 'Alice', id: 101 };

  myForm: FormGroup;

  fieldOptions: ISelectOption[] = [
    { label: 'Angular', value: 'angular' },
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Svelte', value: 'svelte', disabled: true },
    { label: 'Node.js', value: 'nodejs' },

  ];

  constructor(private formBuilder: FormBuilder) {
    this.myForm = this.formBuilder.group({
      technologies: [['angular']]
    });
  }

  resetData(): void {
    this.parentData = { name: 'Bob', id: 102 }
  }




}
