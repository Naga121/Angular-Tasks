import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChildComponent {

  @Input({ required: true }) data!: { name: string, id: number };
  @Output() dataChange = new EventEmitter<{ name: string, id: number }>();

  onNameChange(newName: any): void {
    const immutableData = { ...this.data, name: newName.target.value  };
    this.dataChange.emit(immutableData);

  }

}
