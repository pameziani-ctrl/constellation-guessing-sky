import { describe, expect, it } from 'vitest';
import { canPublish, isComplete, normalizeGuess, type Constellation } from '@/lib/universe';
describe('Constellation rules',()=>{
 it('requires a name, nickname, message and at least three unique stars',()=>{expect(canPublish('My sky','Maya','Thank you',[0,1,2])).toBe(true);expect(canPublish('My sky','Maya','Thank you',[0,1])).toBe(false);expect(canPublish('My sky','Maya','Thank you',[0,1,1])).toBe(false);expect(canPublish('','Maya','Thank you',[0,1,2])).toBe(false);expect(canPublish('My sky','','Thank you',[0,1,2])).toBe(false);expect(canPublish('My sky','Maya','',[0,1,2])).toBe(false);});
 it('limits selections to twelve existing stars',()=>{expect(canPublish('Sky','Me','Hi',Array.from({length:12},(_,i)=>i))).toBe(true);expect(canPublish('Sky','Me','Hi',Array.from({length:13},(_,i)=>i))).toBe(false);expect(canPublish('Sky','Me','Hi',[0,1,80])).toBe(false);});
 it('matches author guesses without case or surrounding whitespace',()=>{expect(normalizeGuess('  MAYA ')).toBe('maya');expect(normalizeGuess('Leo')).not.toBe(normalizeGuess('Noor'));});
 it('unlocks the final constellation only after everyone is discovered',()=>{const stories:Constellation[]=[{id:'1',name:'A',message:'Hi',points:[0,1,2],is_sample:false},{id:'2',name:'B',message:'Hi',points:[3,4,5],is_sample:false}];expect(isComplete(stories,[{constellation_id:'1',author:'Maya'}])).toBe(false);expect(isComplete(stories,[{constellation_id:'1',author:'Maya'},{constellation_id:'2',author:'Leo'}])).toBe(true);expect(isComplete([],[])).toBe(false);});
});
