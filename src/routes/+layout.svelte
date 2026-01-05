<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Learn Jujutsu - Interactive VCS Tutorial</title>
	<meta name="description" content="Learn Jujutsu (jj) version control through interactive terminal-based lessons. Perfect for Git users transitioning to jj." />
	<link rel="icon" href="/favicon.svg" />
</svelte:head>

{@render children()}
