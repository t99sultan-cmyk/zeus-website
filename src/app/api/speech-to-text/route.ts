import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ 
        text: "Демо-текст: распознавание голоса недоступно из-за отсутствия OPENAI_API_KEY." 
      });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // We must create a File or Blob with type to send to Whisper
    const blob = new Blob([buffer], { type: file.type || 'audio/webm' });
    const fileObj = new File([blob], file.name || 'audio.webm', { type: file.type || 'audio/webm' });

    const response = await openai.audio.transcriptions.create({
      file: fileObj,
      model: 'whisper-1',
      language: 'ru', // Force Russian for this demo
    });

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error('Speech-to-text API Error:', error);
    return NextResponse.json({ error: 'Failed to transcribe audio', details: error.message }, { status: 500 });
  }
}
