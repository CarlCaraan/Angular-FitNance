import { Component } from '@angular/core';
import { ComingSoon } from '../../components/coming-soon/coming-soon';

@Component({
  imports: [ComingSoon],
  selector: 'app-workout',
  styleUrl: './workout.css',
  templateUrl: './workout.html',
})
export class Workout {}
