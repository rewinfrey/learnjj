<script lang="ts">
	import { goto } from '$app/navigation';
	import Terminal from '$lib/components/Terminal.svelte';
	import LessonSidebar from '$lib/components/LessonSidebar.svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import { lessonStore, currentStep } from '$lib/stores/lesson';
	import { getLesson, getAdjacentLessons } from '$lib/content/lessons';

	interface Props {
		data: {
			moduleId: string;
			lessonId: string;
		};
	}

	let { data }: Props = $props();

	const lesson = $derived(getLesson(data.moduleId, data.lessonId));
	const adjacent = $derived(getAdjacentLessons(data.moduleId, data.lessonId));

	let terminalComponent: Terminal;

	function handleCommand(command: string) {
		const step = $currentStep;
		if (!step) return;

		const trimmed = command.trim().toLowerCase();
		const expected = step.expectedCommand?.toLowerCase() ?? '';

		// Simple validation: command must start with the expected command
		// e.g., "jj --version" matches expected "jj --version"
		// e.g., "jj git init ." matches expected "jj git init"
		// e.g., "jj" does NOT match "jj --version"
		const isMatch = !expected || trimmed.startsWith(expected);

		if (trimmed && isMatch && step.simulatedOutput) {
			for (const line of step.simulatedOutput) {
				terminalComponent.writeOutput(line);
			}
			lessonStore.completeStep();
		} else if (trimmed) {
			terminalComponent.writeColored(`Try: ${step.commandHint}`, 'yellow');
		}
	}

	function navigateToLesson(targetLesson: typeof adjacent.prev) {
		if (targetLesson) {
			goto(`/learn/${targetLesson.module}/${targetLesson.id}`);
		}
	}
</script>

{#if lesson}
	<div class="h-screen flex flex-col bg-gray-900">
		<Navigation />

		<!-- Main content: Little Schemer split layout -->
		<div class="flex-1 flex min-h-0">
			<!-- Left panel: Lesson guide -->
			<div class="w-[400px] flex-shrink-0 border-r border-gray-700">
				<LessonSidebar
					{lesson}
					hasPrevious={!!adjacent.prev}
					hasNext={!!adjacent.next}
					onPrevious={() => navigateToLesson(adjacent.prev)}
					onNext={() => navigateToLesson(adjacent.next)}
				/>
			</div>

			<!-- Right panel: Terminal -->
			<div class="flex-1 flex flex-col min-w-0 p-4">
				<Terminal
					bind:this={terminalComponent}
					title="jj-sandbox"
					initialOutput={lesson.initialTerminalOutput ?? []}
					onCommand={handleCommand}
				/>
			</div>
		</div>
	</div>
{:else}
	<div class="h-screen flex items-center justify-center bg-gray-900">
		<div class="text-center">
			<h1 class="text-2xl font-bold text-white mb-2">Lesson not found</h1>
			<p class="text-gray-400 mb-4">The requested lesson could not be found.</p>
			<a href="/" class="text-terminal-cyan hover:underline">Return home</a>
		</div>
	</div>
{/if}
