import {bindings} from '../content/generated/practice.ts';
import {bindPreset,createProviderRegistry} from './providers/index.ts';
import {bindCourse} from './providers/builtin.ts';
import {courseRegistrations} from './providers/courses.ts';

export const practiceRegistry = createProviderRegistry([
  ...courseRegistrations.map(bindCourse),
  ...bindings.map(bindPreset),
]);
