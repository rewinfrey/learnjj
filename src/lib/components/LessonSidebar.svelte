<script lang="ts">
	import { lessonStore, currentStep, lessonProgress, isLessonComplete } from '$lib/stores/lesson';
	import type { Lesson } from '$lib/content/lessons';

	interface Props {
		lesson: Lesson;
		onPrevious?: () => void;
		onNext?: () => void;
		hasPrevious?: boolean;
		hasNext?: boolean;
	}

	let { lesson, onPrevious, onNext, hasPrevious = false, hasNext = false }: Props = $props();

	// Initialize lesson in store
	$effect(() => {
		lessonStore.loadLesson(lesson);
	});

	function handleNextStep() {
		if ($isLessonComplete) {
			onNext?.();
		} else if ($lessonStore.isStepComplete) {
			lessonStore.nextStep();
		}
	}

	function handlePreviousStep() {
		if ($lessonStore.currentStepIndex > 0) {
			lessonStore.previousStep();
		} else {
			onPrevious?.();
		}
	}
</script>

<div class="flex flex-col h-full bg-gray-800">
	<!-- Header -->
	<div class="p-4 border-b border-gray-700">
		<div class="text-sm text-gray-400 mb-1">
			Module {lesson.moduleNumber} • Lesson {lesson.lessonNumber}
		</div>
		<h1 class="text-xl font-semibold text-white">{lesson.title}</h1>
	</div>

	<!-- Content -->
	<div class="flex-1 overflow-y-auto p-6">
		{#if $currentStep}
			<div class="space-y-6">
				<!-- Instruction (the "question" in Little Schemer style) -->
				<div class="prose prose-invert prose-sm max-w-none">
					{#each $currentStep.instruction.split('\n\n') as paragraph}
						<p class="text-gray-200 leading-relaxed whitespace-pre-wrap">{paragraph}</p>
					{/each}
				</div>

				<!-- Command hint -->
				{#if $currentStep.commandHint && !$lessonStore.isStepComplete}
					<div class="mt-6">
						<div class="text-sm text-gray-400 mb-2">Try this command:</div>
						<code class="command-hint">{$currentStep.commandHint}</code>
					</div>
				{/if}

				<!-- Explanation (shown after step is complete) -->
				{#if $lessonStore.isStepComplete && $currentStep.explanation}
					<div class="mt-6 p-4 bg-gray-700/50 rounded-lg border-l-4 border-terminal-cyan">
						<p class="text-gray-300 text-sm leading-relaxed">{$currentStep.explanation}</p>
					</div>
				{/if}
			</div>
		{/if}
	</div>

	<!-- Progress bar -->
	<div class="px-6 py-2 border-t border-gray-700">
		<div class="flex items-center gap-2">
			<div class="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
				<div
					class="h-full bg-terminal-green transition-all duration-300"
					style="width: {$lessonProgress.percentage}%"
				></div>
			</div>
			<span class="text-sm text-gray-400 tabular-nums">
				{$lessonProgress.current}/{$lessonProgress.total}
			</span>
		</div>
	</div>

	<!-- Navigation -->
	<div class="p-4 border-t border-gray-700 flex justify-between">
		<button
			onclick={handlePreviousStep}
			disabled={$lessonStore.currentStepIndex === 0 && !hasPrevious}
			class="px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
		>
			← Previous
		</button>

		<button
			onclick={handleNextStep}
			disabled={!$lessonStore.isStepComplete && !$isLessonComplete}
			class="px-4 py-2 text-sm bg-terminal-blue text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
		>
			{#if $isLessonComplete && hasNext}
				Next Lesson →
			{:else if $isLessonComplete}
				Complete!
			{:else}
				Continue →
			{/if}
		</button>
	</div>
</div>

<style>
	.prose p {
		margin-bottom: 1rem;
	}
	.prose p:last-child {
		margin-bottom: 0;
	}
</style>
