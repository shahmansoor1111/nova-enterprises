// Uploaded images are stored in Supabase, so every visitor sees them.
import { useEffect, useState } from 'react'
import { services } from '../data/content'
import { supabase } from '../lib/supabase'

const original = services.map(s => [...s.gallery])   // images that come with the code
const listeners = new Set()
let uploads = []
let version = 0

const BUCKET = 'site-images'

async function readAll() {
  if (!supabase) return []
  const { data, error } = await supabase.from('images').select('*').order('created_at')
  if (error) throw error
  return data
}

async function refresh() {
  const rows = await readAll()
  uploads = rows.map(r => ({ ...r, src: supabase.storage.from(BUCKET).getPublicUrl(r.path).data.publicUrl }))
  services.forEach((s, i) => {
    const mine = uploads.filter(u => u.slug === s.slug)
    const list = [...original[i]]
    // the last 3 images of a gallery are the ones shown on the homepage
    list.splice(Math.max(list.length - 3, 0), 0, ...mine.filter(u => !u.home))
    list.push(...mine.filter(u => u.home))
    s.gallery.splice(0, s.gallery.length, ...list)
  })
  version += 1
  listeners.forEach(fn => fn())
}

// shrink large phone photos before saving
async function shrink(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return new Promise((ok, fail) => canvas.toBlob(b => b ? ok(b) : fail(new Error('convert')), 'image/jpeg', .84))
}

export async function addImage({ slug, file, title, details, home }) {
  const blob = await shrink(file)
  const path = `${slug}/${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`
  const files = supabase.storage.from(BUCKET)
  const sent = await files.upload(path, blob, { contentType: 'image/jpeg', cacheControl: '3600' })
  if (sent.error) throw sent.error
  const { error } = await supabase.from('images').insert({ slug, title, details, home, path })
  if (error) {
    await files.remove([path])   // do not leave an unused file behind
    throw error
  }
  await refresh()
}

export async function removeImage(id) {
  const { data, error } = await supabase.from('images').delete().eq('id', id).select()
  if (error) throw error
  if (!data.length) throw new Error('Not allowed')
  const gone = await supabase.storage.from(BUCKET).remove([data[0].path])
  if (gone.error) console.error(gone.error)
  await refresh()
}

export const getUploads = slug => uploads.filter(u => u.slug === slug)

// re-renders the caller whenever uploaded images change
export function useUploads() {
  const [v, setV] = useState(version)
  useEffect(() => {
    const fn = () => setV(version)
    listeners.add(fn)
    fn()
    return () => listeners.delete(fn)
  }, [])
  return v
}

refresh().catch(err => console.error('Could not load uploaded images', err))