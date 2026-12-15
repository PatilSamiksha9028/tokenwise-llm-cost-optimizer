import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
const schema=z.object({report:z.record(z.unknown()),email:z.string().email().optional(),company:z.string().max(120).optional()});
export async function POST(req:NextRequest){
 try{
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Invalid report payload"},{status:400});
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)
   return NextResponse.json({error:"Report storage is not configured. Set up Supabase before enabling save/share."},{status:503});
  const {createClient}=await import("@supabase/supabase-js");
  const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
  const {data,error}=await db.from("reports").insert({public_report:parsed.data.report,email:parsed.data.email??null,company:parsed.data.company??null}).select("id").single();
  if(error)throw error;
  return NextResponse.json({id:data.id,url:`${process.env.NEXT_PUBLIC_APP_URL??req.nextUrl.origin}/r/${data.id}`});
 }catch{return NextResponse.json({error:"Could not save report."},{status:500})}
}
