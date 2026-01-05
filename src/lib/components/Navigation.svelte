<script lang="ts">
	import { page } from '$app/stores';

	const navItems = [
		{ href: '/learn/foundations/what-is-jj', label: 'Foundations', id: 'foundations' },
		{ href: '/git-users', label: 'Git Users', id: 'git-users' },
		{ href: '/workflows', label: 'Workflows', id: 'workflows' },
		{ href: '/github', label: 'GitHub', id: 'github' }
	];

	function isActive(href: string): boolean {
		return $page.url.pathname.startsWith(href.split('/').slice(0, 3).join('/'));
	}
</script>

<nav class="bg-gray-900 border-b border-gray-800">
	<div class="max-w-screen-2xl mx-auto px-4">
		<div class="flex items-center h-14">
			<!-- Logo -->
			<a href="/" class="flex items-center gap-2 text-white font-semibold hover:text-gray-200 transition-colors">
				<span class="text-2xl">🥋</span>
				<span>Learn Jujutsu</span>
			</a>

			<!-- Nav links -->
			<div class="ml-8 flex items-center gap-1">
				{#each navItems as item}
					<a
						href={item.href}
						class="px-3 py-2 text-sm rounded-md transition-colors {isActive(item.href)
							? 'bg-gray-800 text-white'
							: 'text-gray-400 hover:text-white hover:bg-gray-800/50'}"
					>
						{item.label}
					</a>
				{/each}
			</div>

			<!-- Right side -->
			<div class="ml-auto flex items-center gap-4">
				<a
					href="https://docs.jj-vcs.dev/latest/"
					target="_blank"
					rel="noopener noreferrer"
					class="text-sm text-gray-400 hover:text-white transition-colors"
				>
					jj Docs ↗
				</a>
				<a
					href="https://github.com/jj-vcs/jj"
					target="_blank"
					rel="noopener noreferrer"
					class="text-sm text-gray-400 hover:text-white transition-colors"
				>
					GitHub ↗
				</a>
			</div>
		</div>
	</div>
</nav>
