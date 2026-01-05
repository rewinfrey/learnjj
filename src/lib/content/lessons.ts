export interface LessonStep {
	/** The question or instruction shown on the left panel */
	instruction: string;
	/** Optional hint about what command to try */
	commandHint?: string;
	/** Expected command (for validation in future real terminal mode) */
	expectedCommand?: string;
	/** Simulated output to show when command is entered */
	simulatedOutput?: string[];
	/** Additional explanation shown after the command runs */
	explanation?: string;
}

export interface Lesson {
	id: string;
	module: string;
	moduleNumber: number;
	lessonNumber: number;
	title: string;
	description: string;
	/** Steps in Little Schemer Q&A format */
	steps: LessonStep[];
	/** Commands to run to set up the terminal environment */
	setupCommands?: string[];
	/** Initial terminal output before lesson starts */
	initialTerminalOutput?: string[];
}

export interface Module {
	id: string;
	number: number;
	title: string;
	description: string;
	lessons: Lesson[];
}

// Module 1: Foundations
export const foundationsModule: Module = {
	id: 'foundations',
	number: 1,
	title: 'Foundations',
	description: 'Get started with Jujutsu from scratch',
	lessons: [
		{
			id: 'what-is-jj',
			module: 'foundations',
			moduleNumber: 1,
			lessonNumber: 1,
			title: 'What is Jujutsu?',
			description: 'Understand what jj is and why it exists',
			initialTerminalOutput: [
				'\x1b[36m Welcome to the Jujutsu learning environment!\x1b[0m',
				'',
				' This is a simulated terminal where you can learn jj commands.',
				' Type commands and see how jj works.',
				''
			],
			steps: [
				{
					instruction:
						"Let's start by checking if jj is available. What happens when you ask jj for its version?",
					commandHint: 'jj --version',
					expectedCommand: 'jj --version',
					simulatedOutput: ['jj 0.24.0'],
					explanation:
						"Jujutsu (jj) is installed! It's a modern version control system that rethinks how we work with code history."
				},
				{
					instruction:
						"Now, what makes jj different from Git? The key insight is this: in jj, your working directory is *always* a commit. There's no staging area. Every change you make is already part of a commit.\n\nLet's see this in action. First, let's create a new repository.",
					commandHint: 'jj git init',
					expectedCommand: 'jj git init',
					simulatedOutput: [
						'Initialized repo in "."',
						'Done importing changes from the underlying Git repo.'
					],
					explanation:
						'We used `jj git init` to create a Git-compatible repository. This means you can use jj while still pushing to GitHub!'
				},
				{
					instruction:
						"Now let's check the status. Notice anything different from `git status`?",
					commandHint: 'jj status',
					expectedCommand: 'jj status',
					simulatedOutput: [
						'The working copy is clean',
						'Working copy : \x1b[33mrlvkpntz\x1b[0m \x1b[36m68a386f2\x1b[0m (empty) (no description set)',
						'Parent commit: \x1b[33mzzzzzzzz\x1b[0m \x1b[36m00000000\x1b[0m (empty) (no description set)'
					],
					explanation:
						"See that? Your working copy already *is* a commit (rlvkpntz). In Git, you'd have uncommitted changes. In jj, those changes are already in a commit - just one without a description yet."
				},
				{
					instruction:
						"Those strange letters like `rlvkpntz` are called **change IDs**. They're unique identifiers for each change. jj also shows commit IDs (the hex numbers), but change IDs are more stable - they stay the same even when you modify a commit.\n\nLet's look at the history to understand the structure better.",
					commandHint: 'jj log',
					expectedCommand: 'jj log',
					simulatedOutput: [
						'\x1b[33m@\x1b[0m  \x1b[33mrlvkpntz\x1b[0m \x1b[36mtest@example.com\x1b[0m \x1b[35m2024-01-15 10:30:00\x1b[0m \x1b[36m68a386f2\x1b[0m',
						'\x1b[33m│\x1b[0m  (empty) (no description set)',
						'\x1b[33m◆\x1b[0m  \x1b[33mzzzzzzzz\x1b[0m \x1b[36mroot()\x1b[0m \x1b[36m00000000\x1b[0m',
						'   (empty) (no description set)'
					],
					explanation:
						"The `@` symbol marks your current working copy. The `◆` is the root commit - every jj repo has one. Notice how there's already a commit for your working copy, even though you haven't created any files yet!"
				}
			]
		},
		{
			id: 'installation-setup',
			module: 'foundations',
			moduleNumber: 1,
			lessonNumber: 2,
			title: 'Installation & Setup',
			description: 'Configure jj for your development environment',
			initialTerminalOutput: [
				'\x1b[36m Let\'s configure Jujutsu for your system.\x1b[0m',
				''
			],
			steps: [
				{
					instruction:
						"Before we can start making commits, jj needs to know who you are. Let's check the current configuration.",
					commandHint: 'jj config list',
					expectedCommand: 'jj config list',
					simulatedOutput: [
						'# No user configuration found',
						'# Run `jj config set --user user.name "Your Name"` to set your name',
						'# Run `jj config set --user user.email "you@example.com"` to set your email'
					],
					explanation:
						"Just like Git, jj needs your name and email to attribute commits to you. Let's set them up."
				},
				{
					instruction: "Set your name first. This will be shown in your commit history.",
					commandHint: 'jj config set --user user.name "Your Name"',
					expectedCommand: 'jj config set --user user.name',
					simulatedOutput: [],
					explanation: 'Your name is now configured. The `--user` flag means this applies to all your jj repos.'
				},
				{
					instruction: 'Now set your email address.',
					commandHint: 'jj config set --user user.email "you@example.com"',
					expectedCommand: 'jj config set --user user.email',
					simulatedOutput: [],
					explanation:
						'Email configured! These settings are stored in `~/.jjconfig.toml`. Unlike Git which uses `.gitconfig`, jj uses TOML format for configuration.'
				},
				{
					instruction: "Let's verify your configuration is set correctly.",
					commandHint: 'jj config list --user',
					expectedCommand: 'jj config list --user',
					simulatedOutput: [
						'user.email = "you@example.com"',
						'user.name = "Your Name"'
					],
					explanation:
						"You're all set! Your identity will now be recorded with each change you make."
				}
			]
		},
		{
			id: 'first-repository',
			module: 'foundations',
			moduleNumber: 1,
			lessonNumber: 3,
			title: 'Your First Repository',
			description: 'Create and explore a jj repository',
			initialTerminalOutput: [
				'\x1b[36m Let\'s create your first real Jujutsu repository!\x1b[0m',
				'',
				'$ mkdir my-project && cd my-project',
				''
			],
			steps: [
				{
					instruction:
						"We're in a fresh directory. Let's initialize it as a jj repository. Since we want to be able to push to GitHub later, we'll use the Git backend.",
					commandHint: 'jj git init',
					expectedCommand: 'jj git init',
					simulatedOutput: [
						'Initialized repo in "."',
						'Done importing changes from the underlying Git repo.'
					],
					explanation:
						'`jj git init` creates a repo that stores its data in Git format. This means you can interact with GitHub, GitLab, or any Git server. There\'s also `jj init` for native jj repos, but Git-backed repos are more practical for now.'
				},
				{
					instruction:
						"Now let's create a file and see how jj handles it differently than Git.",
					commandHint: 'echo "# My Project" > README.md',
					expectedCommand: 'echo',
					simulatedOutput: [],
					explanation: "We've created a README file. Now let's see what jj thinks about it."
				},
				{
					instruction:
						"Check the status. Remember: in jj, your working directory *is* a commit.",
					commandHint: 'jj status',
					expectedCommand: 'jj status',
					simulatedOutput: [
						'Working copy changes:',
						'\x1b[32mA\x1b[0m README.md',
						'Working copy : \x1b[33mrlvkpntz\x1b[0m \x1b[36m7b3f8a21\x1b[0m (no description set)',
						'Parent commit: \x1b[33mzzzzzzzz\x1b[0m \x1b[36m00000000\x1b[0m (empty) (no description set)'
					],
					explanation:
						"See that \x1b[32mA\x1b[0m next to README.md? That means it's been Added. But notice: we didn't `git add` anything! In jj, changes are automatically tracked. The working copy commit (rlvkpntz) already includes this file."
				},
				{
					instruction:
						"In Git, you'd now need to stage and commit. In jj, you just describe what you did. That's it.",
					commandHint: 'jj describe -m "Add project README"',
					expectedCommand: 'jj describe',
					simulatedOutput: [
						'Working copy now at: \x1b[33mrlvkpntz\x1b[0m \x1b[36m9c4d2e18\x1b[0m Add project README',
						'Parent commit      : \x1b[33mzzzzzzzz\x1b[0m \x1b[36m00000000\x1b[0m (empty) (no description set)'
					],
					explanation:
						"That's the jj way! No staging, no committing - just describe your change. The commit already existed; you just gave it a meaningful description. Notice the commit ID changed (from 7b3f8a21 to 9c4d2e18) - that's because the commit content changed when we added the message."
				},
				{
					instruction: "Let's view our history to see what we've created.",
					commandHint: 'jj log',
					expectedCommand: 'jj log',
					simulatedOutput: [
						'\x1b[33m@\x1b[0m  \x1b[33mrlvkpntz\x1b[0m \x1b[36myou@example.com\x1b[0m \x1b[35m2024-01-15 10:35:00\x1b[0m \x1b[36m9c4d2e18\x1b[0m',
						'\x1b[33m│\x1b[0m  Add project README',
						'\x1b[33m◆\x1b[0m  \x1b[33mzzzzzzzz\x1b[0m \x1b[36mroot()\x1b[0m \x1b[36m00000000\x1b[0m',
						'   (empty) (no description set)'
					],
					explanation:
						"Your first commit with jj! The `@` shows where your working copy is. You've now experienced the core jj workflow: make changes, describe them. No staging needed."
				},
				{
					instruction:
						"One more thing: let's start a new change. In jj, you use `jj new` to create a fresh commit to work in.",
					commandHint: 'jj new',
					expectedCommand: 'jj new',
					simulatedOutput: [
						'Working copy now at: \x1b[33msqpuoqvx\x1b[0m \x1b[36mf1a2b3c4\x1b[0m (empty) (no description set)',
						'Parent commit      : \x1b[33mrlvkpntz\x1b[0m \x1b[36m9c4d2e18\x1b[0m Add project README'
					],
					explanation:
						"`jj new` creates a new empty commit on top of your current one. Now you're ready to make more changes! This is like creating a new 'workspace' for your next feature. The previous commit is now your parent."
				}
			]
		}
	]
};

// All modules
export const modules: Module[] = [foundationsModule];

// Helper to get a lesson by module and lesson ID
export function getLesson(moduleId: string, lessonId: string): Lesson | undefined {
	const module = modules.find((m) => m.id === moduleId);
	return module?.lessons.find((l) => l.id === lessonId);
}

// Helper to get next/previous lesson
export function getAdjacentLessons(
	moduleId: string,
	lessonId: string
): { prev: Lesson | null; next: Lesson | null } {
	let allLessons: Lesson[] = [];
	for (const mod of modules) {
		allLessons = [...allLessons, ...mod.lessons];
	}

	const currentIndex = allLessons.findIndex(
		(l) => l.module === moduleId && l.id === lessonId
	);

	return {
		prev: currentIndex > 0 ? allLessons[currentIndex - 1] : null,
		next: currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null
	};
}
