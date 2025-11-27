import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, ElementRef, forwardRef, HostListener, inject, Input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

export interface ISelectOption {
  label: string;
  value: any;
  disabled?: boolean;
}

@Component({
  selector: 'app-multi-select-dropdown',
  imports: [CommonModule],
  templateUrl: './multi-select-dropdown.component.html',
  styleUrl: './multi-select-dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectDropdownComponent),
      multi: true,
    },
  ],

})
export class MultiSelectDropdownComponent {

  @Input() options: ISelectOption[] = [];
  @Input() placeholder: string = 'Select multi technologies...';

  // Internal state managed by Signals
  public readonly selectedValuesSignal = signal<any[]>([]);
  public readonly isOpenSignal = signal(false);
  public readonly highlightedIndexSignal = signal(-1);

  // Expose signals as readable values
  public isOpen = this.isOpenSignal.asReadonly();
  public highlightedIndex = this.highlightedIndexSignal.asReadonly();
  public selectedValues = this.selectedValuesSignal.asReadonly();

  // Reference to the host element for click-outside and scroll logic
  private readonly el = inject(ElementRef);

  constructor() { }

  // ControlValueAccessor hooks
  private onChange: (value: any[]) => void = () => { };
  private onTouched: () => void = () => { };

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.    
  }


  public displayValue = computed(() => {
    const count = this.selectedValuesSignal().length;    
    if (count === 0) {
      return this.placeholder;
    } else if (count === 1) {
      const selectedValue = this.selectedValuesSignal()[0];
      return this.options.find(option => option.value === selectedValue)?.label || '1 item selected';
    }
    return `${count} items selected`;
  });

  public buttonClasses = computed(() => {
    return this.selectedValuesSignal().length === 0 ? 'text-muted' : 'text-dark-emphasis';
  });

  public getOptionClasses(option: ISelectOption, index: number): string {
    let classes = 'list-group-item list-group-item-action d-flex align-items-center fw-semibold ';
    if (option.disabled) {
      classes += 'disabled bg-light text-muted ';
    } else {
      if (index === this.highlightedIndex()) {
        classes += 'bg-primary-subtle ';
      }
      if (this.isSelected(option)) {
        classes += 'bg-primary-subtle text-primary ';
      }
    }
    return classes;
  }

  public toggleOpen(): void {
    this.isOpenSignal.update(open => !open);
    if (this.isOpen()) {
      this.highlightedIndexSignal.set(-1);
    }
  }

  public toggleOption(option: ISelectOption): void {
    if (option.disabled) return;
    this.selectedValuesSignal.update(values => {
      const index = values.indexOf(option.value);
      if (index > -1) {
        return values.filter(v => v !== option.value);
      } else {
        return [...values, option.value];
      }
    });
    this.onChange(this.selectedValuesSignal());
    this.onTouched();
  }

  public isSelected(option: ISelectOption): boolean {
    return this.selectedValuesSignal().includes(option.value);
  }

  writeValue(value: any): void {
    const values = Array.isArray(value) ? value : [];
    this.selectedValuesSignal.set(values);
  }

  registerOnChange(fn: (value: any[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  // Listens for key presses on the component host element (due to tabindex="0")
  @HostListener('keydown', ['$event']) handleKeydown(event: KeyboardEvent): void {
    if (!this.isOpen()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        this.isOpenSignal.set(true);
        this.highlightedIndexSignal.set(0);
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightedIndexSignal.update(index => Math.min(index + 1, this.options.length - 1));
        this.scrollIntoView(this.highlightedIndex());
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.highlightedIndexSignal.update(index =>
          Math.max(index - 1, 0)
        );
        this.scrollIntoView(this.highlightedIndex());
        break;
      case 'Enter':
      case ' ': // Spacebar
        event.preventDefault();
        if (this.highlightedIndex() > -1) {
          const highlightedOption = this.options[this.highlightedIndex()];
          this.toggleOption(highlightedOption);
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.isOpenSignal.set(false);
        this.el.nativeElement.querySelector('button').focus(); // Focus the toggle button
        break;
    }
  }

  // Handle click outside to close the dropdown
  @HostListener('document:click', ['$event']) onClickOutside(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target)) {
      this.isOpenSignal.set(false);
    }
  }

  // Helper to scroll the highlighted item into the view of the dropdown panel
  private scrollIntoView(index: number): void {
    setTimeout(() => {
      const listGroup = this.el.nativeElement.querySelector('.list-group');
      const itemElement = listGroup?.children[index];
      itemElement?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 0)
  }

}
