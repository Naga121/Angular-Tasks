import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface IDataRow {
  id: number;
  content: string;
}

@Component({
  selector: 'app-virtual-list',
  imports: [CommonModule, ScrollingModule],
  templateUrl: './virtual-list.component.html',
  styleUrl: './virtual-list.component.scss'
})
export class VirtualListComponent {

  public items: IDataRow[] = [];
  private readonly TOTAL_ROWS = 10000;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.items = this.generateData(this.TOTAL_ROWS);
    console.log(`Generated ${this.items.length} rows.`);
  }

  private generateData(count: number): IDataRow[] {
    const data: IDataRow[] = [];
    for (let i = 1; i <= count; i++) {
      data.push({
        id: i,
        content: `#${i} - This is a very long row description to test performance.`
      });
    }
    return data
  }

}
