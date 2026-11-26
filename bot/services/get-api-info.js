/**
 *
 * @param category {string}
 * @param days {number}
 * @return {Promise<Record<string, number>>}
 */
export default async function (category, days) {
	const response = await fetch(`${process.env.API_URL}/${category}?days=${days}`);
	return await response.json();
}
