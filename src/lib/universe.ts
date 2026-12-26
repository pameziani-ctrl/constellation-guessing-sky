export type Constellation = { id: string; name: string; message: string; points: number[]; is_sample: boolean };
export type Discovery = { constellation_id: string; author: string };
export const finalMessage = 'Of all the stars, in all the skies, I’m so glad our paths crossed. Every little moment with you is a universe of its own. Here’s to everything we’ve shared — and all the beautiful things still to come. Happy anniversary.';
export function normalizeGuess(value: string) { return value.trim().toLocaleLowerCase(); }
export function canPublish(name: string, author: string, message: string, points: number[]) { return !!name.trim() && name.trim().length <= 60 && !!author.trim() && author.trim().length <= 60 && !!message.trim() && message.trim().length <= 2000 && points.length >= 3 && points.length <= 12 && new Set(points).size === points.length && points.every(p => Number.isInteger(p) && p >= 0 && p < 80); }
export function isComplete(stories: Constellation[], discoveries: Discovery[]) { return stories.length > 0 && stories.every(s => discoveries.some(d => d.constellation_id === s.id)); }
export function seeded(n: number) { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
const positions: Record<number, [number, number]> = {5:[130,260],12:[210,220],18:[285,290],24:[255,365],31:[160,390],41:[1090,220],46:[1170,280],52:[1120,365],59:[1230,405],62:[900,640],67:[1020,610],73:[1080,695],78:[1170,650]};
export const starPoints = Array.from({length:80},(_,id) => ({ id, x:positions[id]?.[0] ?? 70+seeded(id+1)*1260, y:positions[id]?.[1] ?? 110+seeded(id+400)*620 }));
