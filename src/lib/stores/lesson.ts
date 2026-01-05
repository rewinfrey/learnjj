import { writable, derived } from 'svelte/store';
import type { Lesson, LessonStep } from '$lib/content/lessons';

interface LessonState {
	currentLesson: Lesson | null;
	currentStepIndex: number;
	completedSteps: number[];
	isStepComplete: boolean;
}

function createLessonStore() {
	const { subscribe, set, update } = writable<LessonState>({
		currentLesson: null,
		currentStepIndex: 0,
		completedSteps: [],
		isStepComplete: false
	});

	return {
		subscribe,

		/** Load a new lesson */
		loadLesson(lesson: Lesson) {
			set({
				currentLesson: lesson,
				currentStepIndex: 0,
				completedSteps: [],
				isStepComplete: false
			});
		},

		/** Mark current step as complete and optionally advance */
		completeStep() {
			update((state) => {
				if (!state.currentLesson) return state;

				const newCompletedSteps = [...state.completedSteps, state.currentStepIndex];

				return {
					...state,
					completedSteps: newCompletedSteps,
					isStepComplete: true
				};
			});
		},

		/** Move to the next step */
		nextStep() {
			update((state) => {
				if (!state.currentLesson) return state;

				const nextIndex = state.currentStepIndex + 1;
				if (nextIndex >= state.currentLesson.steps.length) {
					return state; // Already at last step
				}

				return {
					...state,
					currentStepIndex: nextIndex,
					isStepComplete: false
				};
			});
		},

		/** Move to the previous step */
		previousStep() {
			update((state) => {
				if (state.currentStepIndex === 0) return state;

				return {
					...state,
					currentStepIndex: state.currentStepIndex - 1,
					isStepComplete: state.completedSteps.includes(state.currentStepIndex - 1)
				};
			});
		},

		/** Go to a specific step */
		goToStep(index: number) {
			update((state) => {
				if (!state.currentLesson) return state;
				if (index < 0 || index >= state.currentLesson.steps.length) return state;

				return {
					...state,
					currentStepIndex: index,
					isStepComplete: state.completedSteps.includes(index)
				};
			});
		},

		/** Reset the lesson */
		reset() {
			update((state) => ({
				...state,
				currentStepIndex: 0,
				completedSteps: [],
				isStepComplete: false
			}));
		}
	};
}

export const lessonStore = createLessonStore();

// Derived store for current step
export const currentStep = derived(lessonStore, ($lesson): LessonStep | null => {
	if (!$lesson.currentLesson) return null;
	return $lesson.currentLesson.steps[$lesson.currentStepIndex] ?? null;
});

// Derived store for progress
export const lessonProgress = derived(lessonStore, ($lesson) => {
	if (!$lesson.currentLesson) return { current: 0, total: 0, percentage: 0 };

	const total = $lesson.currentLesson.steps.length;
	const current = $lesson.currentStepIndex + 1;
	const percentage = Math.round((current / total) * 100);

	return { current, total, percentage };
});

// Check if lesson is complete
export const isLessonComplete = derived(lessonStore, ($lesson) => {
	if (!$lesson.currentLesson) return false;
	return $lesson.completedSteps.length === $lesson.currentLesson.steps.length;
});
