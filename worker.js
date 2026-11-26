const MODEL = "@cf/zai-org/glm-4.7-flash";

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return Response.json({ error: "استخدم POST لإرسال رسالة." }, { status: 405, headers: cors });
    }

    try {
      const body = await request.json();
      const messages = Array.isArray(body.messages) ? body.messages : [];
      if (!messages.length) {
        return Response.json({ error: "اكتب رسالة الأول." }, { status: 400, headers: cors });
      }

      // Keep the conversation short to respect free usage limits.
      const safeMessages = messages.slice(-12).map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 4000)
      }));

      const result = await env.AI.run(MODEL, {
        messages: [
          {
            role: "system",
            content: "أنت HAMO AI، مساعد ذكي مفيد ومحترم. أجب باللغة العربية وبأسلوب مصري واضح عندما يناسب السؤال. كن دقيقاً، وإذا لم تعرف الإجابة فقل ذلك ولا تخترع معلومات."
          },
          ...safeMessages
        ],
        max_tokens: 900
      });

      const answer = result.response || result.choices?.[0]?.message?.content || "لم أتمكن من إنشاء إجابة.";
      return Response.json({ response: answer }, { headers: cors });
    } catch (error) {
      return Response.json(
        { error: "حصلت مشكلة أثناء تشغيل الذكاء الاصطناعي. راجع إعدادات AI في Cloudflare." },
        { status: 500, headers: cors }
      );
    }
  }
};