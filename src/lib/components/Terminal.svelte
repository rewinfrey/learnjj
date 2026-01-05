<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';

	interface Props {
		/** Initial lines to display in the terminal */
		initialOutput?: string[];
		/** Whether the terminal accepts input (for MVP, this is simulated) */
		interactive?: boolean;
		/** Callback when user enters a command */
		onCommand?: (command: string) => void;
		/** Title shown in terminal header */
		title?: string;
	}

	let {
		initialOutput = [],
		interactive = true,
		onCommand,
		title = 'jj-sandbox'
	}: Props = $props();

	let terminalRef: HTMLDivElement;
	let terminal: import('@xterm/xterm').Terminal | null = null;
	let fitAddon: import('@xterm/addon-fit').FitAddon | null = null;
	let currentLine = '';
	let commandHistory: string[] = [];
	let historyIndex = -1;

	const PROMPT = '$ ';

	// Tokyo Night color theme for the terminal
	const theme = {
		background: '#1a1b26',
		foreground: '#a9b1d6',
		cursor: '#c0caf5',
		cursorAccent: '#1a1b26',
		selectionBackground: '#33467c',
		black: '#15161e',
		red: '#f7768e',
		green: '#9ece6a',
		yellow: '#e0af68',
		blue: '#7aa2f7',
		magenta: '#bb9af7',
		cyan: '#7dcfff',
		white: '#a9b1d6',
		brightBlack: '#414868',
		brightRed: '#f7768e',
		brightGreen: '#9ece6a',
		brightYellow: '#e0af68',
		brightBlue: '#7aa2f7',
		brightMagenta: '#bb9af7',
		brightCyan: '#7dcfff',
		brightWhite: '#c0caf5'
	};

	onMount(async () => {
		if (!browser) return;

		const { Terminal } = await import('@xterm/xterm');
		const { FitAddon } = await import('@xterm/addon-fit');
		const { WebLinksAddon } = await import('@xterm/addon-web-links');

		// Import xterm CSS
		await import('@xterm/xterm/css/xterm.css');

		terminal = new Terminal({
			theme,
			fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
			fontSize: 14,
			lineHeight: 1.4,
			cursorBlink: true,
			cursorStyle: 'block',
			scrollback: 1000
		});

		fitAddon = new FitAddon();
		terminal.loadAddon(fitAddon);
		terminal.loadAddon(new WebLinksAddon());

		terminal.open(terminalRef);
		fitAddon.fit();

		// Write initial output
		for (const line of initialOutput) {
			terminal.writeln(line);
		}

		// Show prompt if interactive
		if (interactive) {
			terminal.write(PROMPT);
		}

		// Handle input
		terminal.onData((data) => {
			if (!interactive) return;

			const code = data.charCodeAt(0);

			if (code === 13) {
				// Enter key
				terminal?.writeln('');
				if (currentLine.trim()) {
					commandHistory.push(currentLine);
					historyIndex = commandHistory.length;
					onCommand?.(currentLine);
				}
				currentLine = '';
				terminal?.write(PROMPT);
			} else if (code === 127) {
				// Backspace
				if (currentLine.length > 0) {
					currentLine = currentLine.slice(0, -1);
					terminal?.write('\b \b');
				}
			} else if (code === 27) {
				// Escape sequences (arrow keys)
				// Handle up/down arrows for history
			} else if (code >= 32) {
				// Printable characters
				currentLine += data;
				terminal?.write(data);
			}
		});

		// Handle resize
		const resizeObserver = new ResizeObserver(() => {
			fitAddon?.fit();
		});
		resizeObserver.observe(terminalRef);

		return () => {
			resizeObserver.disconnect();
		};
	});

	onDestroy(() => {
		terminal?.dispose();
	});

	/** Write output to the terminal */
	export function writeOutput(text: string) {
		terminal?.writeln(text);
	}

	/** Write colored output */
	export function writeColored(text: string, color: 'green' | 'yellow' | 'red' | 'cyan' | 'blue') {
		const colors: Record<string, string> = {
			green: '\x1b[32m',
			yellow: '\x1b[33m',
			red: '\x1b[31m',
			cyan: '\x1b[36m',
			blue: '\x1b[34m'
		};
		terminal?.writeln(`${colors[color]}${text}\x1b[0m`);
	}

	/** Clear the terminal */
	export function clear() {
		terminal?.clear();
	}
</script>

<div class="terminal-container flex flex-col h-full">
	<div class="terminal-header">
		<span class="terminal-dot bg-red-500"></span>
		<span class="terminal-dot bg-yellow-500"></span>
		<span class="terminal-dot bg-green-500"></span>
		<span class="ml-4 text-sm text-gray-400 font-mono">{title}</span>
	</div>
	<div bind:this={terminalRef} class="flex-1 p-2 min-h-0"></div>
</div>

<style>
	/* Ensure xterm fits properly */
	:global(.xterm) {
		height: 100%;
		padding: 8px;
	}
	:global(.xterm-viewport) {
		overflow-y: auto !important;
	}
</style>
