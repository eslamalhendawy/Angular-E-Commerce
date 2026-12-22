import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgClass],
  selector: 'app-dynamic-button',
  styleUrl: './dynamic-button.css',
  templateUrl: './dynamic-button.html',
})
export class DynamicButton {
  @Input() buttonText: string = '';
  @Input() buttonClasses: string = '';
  @Input() disabled: boolean = false;
  @Output() buttonClick = new EventEmitter<void>();
}
