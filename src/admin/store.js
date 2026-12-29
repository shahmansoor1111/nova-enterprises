// Demo storage: uploaded images live in THIS browser only (IndexedDB).
// To go live, replace addImage, removeImage and readAll with calls to your server.
import { useEffect, useState } from 'react'
import { services } from '../data/content'

const original = services.map(s => [...s.gallery])   // images that come with the code
const listeners = new Set()
let uploads = []
let version = 0

const openDb = () => new Promise((ok, fail) => {
  const req = indexedDB.open('nova-admin', 1)
  req.onupgradeneeded = () => req.result.createObjectStore('images', { keyPath: 'id' })
  req.onsuccess = () => ok(req.result)
  req.onerror = () => fail(req.error)
})

const run = async (mode, action) => {
  const db = await openDb()
  return new Promise((ok, fail) => {
    const tx = db.transaction('images', mode)
    const req = action(tx.objectStore('images'))
    tx.oncomplete = () => { db.close(); ok(req.result) }
    tx.onabort = tx.onerror = () => { db.close(); fail(tx.error) }
  })
}

const readAll = () => run('readonly', s => s.getAll())

async function refresh() {
  const rows = (await readAll()).sort((a, b) => a.created - b.created)
  uploads.forEach(u => URL.revokeObjectURL(u.src))
  uploads = rows.map(r => ({ ...r, src: URL.createObjectURL(r.blob) }))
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
  const row = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, created: Date.now(), slug, title, details, home, blob }
  await run('readwrite', s => s.add(row))
  await refresh()
}

export async function removeImage(id) {
  await run('readwrite', s => s.delete(id))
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
