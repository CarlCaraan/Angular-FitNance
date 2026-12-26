import { Component } from '@angular/core';
import { ComingSoon } from '../../components/coming-soon/coming-soon';

@Component({
  selector: 'app-progress',
  imports: [ComingSoon],
  template: `<app-coming-soon
    icon="insights"
    heading="Progress isn't available yet"
    message="You'll be able to follow your results over time here. Your current targets and savings are on the dashboard."
  />`,
})
export class Progress {}
