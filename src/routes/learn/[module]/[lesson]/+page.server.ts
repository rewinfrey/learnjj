import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	return {
		moduleId: params.module,
		lessonId: params.lesson
	};
};
