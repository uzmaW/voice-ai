import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const formData = await request.formData();
  const audioFile = formData.get('audio') as File | null;

  if (!audioFile) {
    return new NextResponse(JSON.stringify({ error: 'No audio file provided' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const fileExtension = audioFile.name.split('.').pop() || 'webm';
  const fileName = `${user.id}/${crypto.randomUUID()}.${fileExtension}`;

  // Upload file to Supabase Storage
  const { data: fileData, error: fileError } = await supabase.storage
    .from('voice-notes')
    .upload(fileName, audioFile);

  if (fileError) {
    console.error('Supabase Storage Error:', fileError);
    return new NextResponse(JSON.stringify({ error: 'Failed to upload audio file.', details: fileError.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Insert recording metadata into the database
  const { data: dbData, error: dbError } = await supabase
    .from('recordings')
    .insert({
      user_id: user.id,
      storage_path: fileData.path,
      mime_type: audioFile.type,
      file_size_bytes: audioFile.size,
      // Duration will be calculated on the client or with a more advanced setup
    })
    .select()
    .single();

  if (dbError) {
    console.error('Supabase DB Error:', dbError);
    // Attempt to delete the orphaned file from storage
    await supabase.storage.from('voice-notes').remove([fileName]);
    return new NextResponse(JSON.stringify({ error: 'Failed to save recording metadata.', details: dbError.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return NextResponse.json(dbData);
}
