<script lang="ts">
	import Navigation from '$lib/components/Navigation.svelte';
	import { modules } from '$lib/content/lessons';
</script>

<div class="min-h-screen bg-gray-900">
	<Navigation />

	<!-- Hero section -->
	<div class="max-w-4xl mx-auto px-4 py-16 text-center">
		<h1 class="text-5xl font-bold text-white mb-4">
			Learn <span class="text-terminal-cyan">Jujutsu</span>
		</h1>
		<p class="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
			Master modern version control through interactive terminal lessons. Experience the power of
			jj with hands-on practice.
		</p>
		<a
			href="/learn/foundations/what-is-jj"
			class="inline-block px-8 py-3 bg-terminal-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
		>
			Start Learning
		</a>
	</div>

	<!-- What makes jj different -->
	<div class="max-w-5xl mx-auto px-4 pb-16">
		<div class="grid md:grid-cols-3 gap-6">
			<div class="bg-gray-800 rounded-lg p-6 border border-gray-700">
				<div class="text-3xl mb-3">💡</div>
				<h3 class="text-lg font-semibold text-white mb-2">No Staging Area</h3>
				<p class="text-gray-400 text-sm">
					Your working directory is always a commit. Just describe your changes when you're ready.
					No more <code class="text-terminal-cyan">git add</code>.
				</p>
			</div>

			<div class="bg-gray-800 rounded-lg p-6 border border-gray-700">
				<div class="text-3xl mb-3">🔄</div>
				<h3 class="text-lg font-semibold text-white mb-2">Undo Anything</h3>
				<p class="text-gray-400 text-sm">
					Every operation is recorded. Made a mistake? Just <code class="text-terminal-cyan"
						>jj undo</code
					>. The operations log is like superpowered reflog.
				</p>
			</div>

			<div class="bg-gray-800 rounded-lg p-6 border border-gray-700">
				<div class="text-3xl mb-3">🌿</div>
				<h3 class="text-lg font-semibold text-white mb-2">Branches are Optional</h3>
				<p class="text-gray-400 text-sm">
					Anonymous commits are first-class citizens. Create bookmarks (branches) only when you
					need to push or reference changes.
				</p>
			</div>
		</div>
	</div>

	<!-- Learning paths -->
	<div class="max-w-5xl mx-auto px-4 pb-16">
		<h2 class="text-2xl font-bold text-white mb-6 text-center">Learning Paths</h2>

		<div class="grid md:grid-cols-2 gap-6">
			<!-- Foundations -->
			<div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
				<div class="p-6">
					<div class="flex items-center gap-3 mb-3">
						<span class="text-2xl">📚</span>
						<h3 class="text-xl font-semibold text-white">Foundations</h3>
					</div>
					<p class="text-gray-400 mb-4">
						New to jj? Start here. Learn the core concepts and commands through interactive
						terminal sessions.
					</p>
					<div class="space-y-2">
						{#each modules[0].lessons as lesson}
							<a
								href="/learn/{lesson.module}/{lesson.id}"
								class="block p-3 bg-gray-700/50 rounded hover:bg-gray-700 transition-colors"
							>
								<div class="text-sm text-gray-400">
									Lesson {lesson.lessonNumber}
								</div>
								<div class="text-white">{lesson.title}</div>
							</a>
						{/each}
					</div>
				</div>
			</div>

			<!-- Git Users -->
			<div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
				<div class="p-6">
					<div class="flex items-center gap-3 mb-3">
						<span class="text-2xl">🔀</span>
						<h3 class="text-xl font-semibold text-white">For Git Users</h3>
					</div>
					<p class="text-gray-400 mb-4">
						Already know Git? This path focuses on the mental model shift and shows how your
						existing workflows translate to jj.
					</p>
					<div class="space-y-2">
						<div class="p-3 bg-gray-700/30 rounded border border-dashed border-gray-600">
							<div class="text-gray-500 text-sm">Coming soon</div>
							<div class="text-gray-400">Mental Model Shift</div>
						</div>
						<div class="p-3 bg-gray-700/30 rounded border border-dashed border-gray-600">
							<div class="text-gray-500 text-sm">Coming soon</div>
							<div class="text-gray-400">Command Translation</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- GitHub integration preview -->
	<div class="max-w-5xl mx-auto px-4 pb-16">
		<div class="bg-gradient-to-r from-gray-800 to-gray-800/50 rounded-lg p-8 border border-gray-700">
			<div class="flex items-start gap-6">
				<div class="text-4xl">🐙</div>
				<div>
					<h3 class="text-xl font-semibold text-white mb-2">Works with GitHub</h3>
					<p class="text-gray-400 mb-4">
						jj uses Git as its backend, which means you can push to GitHub, GitLab, or any Git
						remote. Learn how to integrate jj with your existing Git workflow.
					</p>
					<span class="text-sm text-gray-500">GitHub integration guide coming soon</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Footer -->
	<footer class="border-t border-gray-800 py-8">
		<div class="max-w-5xl mx-auto px-4 text-center text-gray-500 text-sm">
			<p class="mb-2">
				Learn Jujutsu is an independent educational project.
			</p>
			<p>
				<a href="https://docs.jj-vcs.dev/latest/" class="text-gray-400 hover:text-white"
					>Official jj Documentation</a
				>
				•
				<a href="https://github.com/jj-vcs/jj" class="text-gray-400 hover:text-white">jj on GitHub</a
				>
			</p>
		</div>
	</footer>
</div>
