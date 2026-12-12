import { authorize,ADMIN_ROLES } from '@/lib/server/auth';
import { processPublication } from '@/lib/server/article-publications';
import { rateLimit } from '@/lib/server/rate-limit';
import { HttpError } from '@/lib/server/http';
import { z } from 'zod';
import { totiCorsHeaders,totiOriginAllowed,totiPreflight } from '@/lib/server/toti-cors';
export const maxDuration=300;
export const dynamic='force-dynamic';
export function OPTIONS(request:Request){return totiPreflight(request);}
export async function POST(request:Request){const headers=totiCorsHeaders(request);if(!totiOriginAllowed(request))return Response.json({error:'Origin not allowed'},{status:403,headers});const access=await authorize(request,ADMIN_ROLES);if(access.response)return new Response(access.response.body,{status:access.response.status,headers});const operator=await access.db.from('toti_operator_access').select('user_id').eq('user_id',access.user.id).maybeSingle();if(operator.error||!operator.data)return Response.json({error:'Toti Room owner access required'},{status:403,headers});try{await rateLimit(request,'article-publication',10);const {id,retry}=z.object({id:z.string().uuid(),retry:z.boolean().optional()}).strict().parse(await request.json());return Response.json(await processPublication(id,retry===true),{headers});}catch(error){if(error instanceof HttpError&&error.status===429)return Response.json({error:'Retry limit reached (10 every 10 minutes). Wait a few minutes, then press Retry publication again.'},{status:429,headers});return Response.json({error:'Publication queued for recovery; check Toti Room status'},{status:503,headers});}}
