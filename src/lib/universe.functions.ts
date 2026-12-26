import { createServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import type { Constellation } from './universe';
export const getSky = createServerFn({method:'GET'}).handler(async () => {
  const all: Constellation[] = [];
  for (let offset = 0;;) {
    const { data, error } = await supabase.from('constellations').select('id,name,message,points,is_sample').order('created_at').order('id').range(offset,offset+199);
    if(error) throw new Error('The sky could not be loaded. Please try again.');
    if(!data?.length) break;
    all.push(...data.map(row => ({...row,points: Array.isArray(row.points) ? row.points.filter((p):p is number => typeof p === 'number') : []})));
    offset += data.length;
  }
  return all;
});
