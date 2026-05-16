import crypto from 'node:crypto';

export function createRandomSeed() {
	return crypto.randomBytes(8).toString('hex');
}

function hashSeed(seed) {
	let hash = 1;
	for (const character of seed) {
		hash = ((hash * 31) + character.codePointAt(0)) % 2_147_483_647;
	}

	return hash;
}

function createRandom(seed) {
	let state = hashSeed(seed);
	return () => {
		state = (state * 16_807) % 2_147_483_647;
		return (state - 1) / 2_147_483_646;
	};
}

export function shuffle(values, seed) {
	const random = createRandom(seed);
	const shuffled = [...values];

	for (let index = shuffled.length - 1; index > 0; index--) {
		const randomIndex = Math.floor(random() * (index + 1));
		[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
	}

	return shuffled;
}
