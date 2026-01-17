'use server'

import { updateArticle } from '@/lib/db/articles'
import { getCurrentUserProfile } from '@/lib/db/profile'
import { revalidatePath } from 'next/cache'

export async function acceptArticle(articleId: string, publishImmediately: boolean = false) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    return { success: false, message: 'Unauthorized: Editor or Admin access required' }
  }

  try {
    await updateArticle(articleId, {
      status: publishImmediately ? 'published' : 'scheduled',
      last_edited_by: profile.id,
    })
    
    revalidatePath('/editor/articles')
    revalidatePath('/editor')
    return { success: true, message: publishImmediately ? 'Article published successfully' : 'Article accepted and scheduled' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to accept article' }
  }
}

export async function requestRevision(articleId: string, notes: string) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    return { success: false, message: 'Unauthorized: Editor or Admin access required' }
  }

  if (!notes || notes.trim().length === 0) {
    return { success: false, message: 'Revision notes are required' }
  }

  try {
    await updateArticle(articleId, {
      status: 'revision-requested',
      editor_notes: notes,
      last_edited_by: profile.id,
    })
    
    revalidatePath('/editor/articles')
    revalidatePath('/editor')
    return { success: true, message: 'Revision requested successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to request revision' }
  }
}

export async function rejectArticle(articleId: string, notes?: string) {
  const profile = await getCurrentUserProfile()
  
  if (!profile || (profile.role !== 'editor' && profile.role !== 'admin')) {
    return { success: false, message: 'Unauthorized: Editor or Admin access required' }
  }

  try {
    await updateArticle(articleId, {
      status: 'revision-requested',
      editor_notes: notes || 'Article rejected. Please review and resubmit.',
      last_edited_by: profile.id,
    })
    
    revalidatePath('/editor/articles')
    revalidatePath('/editor')
    return { success: true, message: 'Article rejected successfully' }
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to reject article' }
  }
}
