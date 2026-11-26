const TEXT_MODEL="@cf/meta/llama-3.1-8b-instruct";
const VISION_MODEL="@cf/meta/llama-3.2-11b-vision-instruct";
export default {async fetch(request,env){
 const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
 if(request.method==="OPTIONS")return new Response(null,{headers:cors});
 if(request.method!=="POST")return Response.json({error:"استخدم POST."},{status:405,headers:cors});
 try{
  const body=await request.json(),messages=Array.isArray(body.messages)?body.messages:[];
  if(!messages.length)return Response.json({error:"اكتب رسالة الأول."},{status:400,headers:cors});
  const safe=messages.slice(-12).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,30000)}));
  const system={role:"system",content:"أنت HAMO AI، مساعد مفيد ومحترم. أجب بالعربية وبأسلوب مصري واضح عندما يناسب السؤال. كن دقيقاً ولا تخترع معلومات."};
  let result;
  if(typeof body.image==="string"&&body.image.startsWith("data:image/")){
   if(body.image.length>7000000)return Response.json({error:"الصورة كبيرة جداً. اختار صورة أصغر من 5 ميجابايت."},{status:413,headers:cors});
   result=await env.AI.run(VISION_MODEL,{messages:[system,...safe],image:body.image,max_tokens:900});
  }else result=await env.AI.run(TEXT_MODEL,{messages:[system,...safe],max_tokens:900});
  return Response.json({response:result.response||result.result||result.choices?.[0]?.message?.content||"لم أتمكن من إنشاء إجابة."},{headers:cors});
 }catch(e){return Response.json({error:"حصلت مشكلة. تأكد من AI Binding، ووافق على ترخيص نموذج الصور في Cloudflare قبل استخدامه."},{status:500,headers:cors})}
}};