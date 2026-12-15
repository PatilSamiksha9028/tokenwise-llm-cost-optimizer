export default async function SharedReport({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 return <main className="shell"><div className="panel"><span className="tag">SHARED REPORT</span><h1>TokenWise report</h1><p className="muted">Report ID: {id}</p><p>This public report route is reserved for saved reports. Configure Supabase and implement a read-only lookup before enabling share links in production.</p><a href="/">Create your own estimate →</a></div></main>
}
