'use client'

import React, { useState, useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const productFormSchema = z.object({
  title: z.string().min(3, 'Min 3 chars').max(100),
  description: z.string().min(10, 'Min 10 chars').max(2000),
  price: z.number({ message: 'Enter a number' }).positive().max(9999),
  category: z.enum(['Website', 'Mobile Apps', 'Extensions', 'AI Agents']),
  subcategory: z.string().optional(),
  tags: z.string(),
  features: z.string(),
  is_new: z.boolean(),
  is_sale: z.boolean(),
  discount: z.number().min(0).max(90),
})

type FormValues = z.infer<typeof productFormSchema>

interface ProductFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingProduct?: any | null   // null = create mode, object = edit mode
  onSuccess?: () => void
}

export function ProductFormDialog({
  open,
  onOpenChange,
  existingProduct,
  onSuccess,
}: ProductFormDialogProps) {
  const isEditMode = Boolean(existingProduct)

  const [uploading, setUploading] = useState(false)
  const [templateKey, setTemplateKey] = useState('')
  const [coverKey, setCoverKey] = useState('')
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      title: '',
      description: '',
      price: 0,
      category: 'Website',
      subcategory: '',
      tags: '',
      features: '',
      is_new: false,
      is_sale: false,
      discount: 0,
    },
  })

  // Correctly use useWatch from react-hook-form — no missing import
  const isSale = useWatch({ control, name: 'is_sale' })

  // Populate form when editing
  useEffect(() => {
    if (existingProduct) {
      reset({
        title: existingProduct.title ?? '',
        description: existingProduct.description ?? '',
        price: existingProduct.price ?? 0,
        category: existingProduct.category ?? 'Website',
        subcategory: existingProduct.subcategory ?? '',
        tags: (existingProduct.tags ?? []).join(', '),
        features: (existingProduct.features ?? []).join('\n'),
        is_new: existingProduct.is_new ?? false,
        is_sale: existingProduct.is_sale ?? false,
        discount: existingProduct.discount ?? 0,
      })
      setTemplateKey(existingProduct.r2_key ?? '')
      setCoverKey(existingProduct.cover_r2_key ?? '')
    } else {
      reset({
        title: '', description: '', price: 0, category: 'Website',
        subcategory: '', tags: '', features: '',
        is_new: false, is_sale: false, discount: 0,
      })
      setTemplateKey('')
      setCoverKey('')
    }
    setFormError('')
  }, [existingProduct, reset, open])

  const uploadFile = async (file: File, type: 'template' | 'cover'): Promise<string> => {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contentType: file.type, size: file.size, uploadType: type }),
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Failed to get upload URL')
    }
    const { uploadUrl, key } = await res.json()
    const uploadRes = await fetch(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type },
    })
    if (!uploadRes.ok) throw new Error('Failed to upload file to R2')
    return key
  }

  const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setFormError('')
    try {
      const key = await uploadFile(file, 'template')
      setTemplateKey(key)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Template upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setFormError('')
    try {
      const key = await uploadFile(file, 'cover')
      setCoverKey(key)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Cover upload failed')
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (data: FormValues) => {
    setFormError('')
    if (!templateKey) {
      setFormError('Template ZIP file is required')
      return
    }

    const payload = {
      ...(isEditMode ? { id: existingProduct.id } : {}),
      title: data.title,
      description: data.description,
      price: data.price,
      category: data.category,
      subcategory: data.subcategory || null,
      tags: data.tags.split(',').map((t) => t.trim()).filter(Boolean),
      features: data.features.split('\n').map((f) => f.trim()).filter(Boolean),
      r2_key: templateKey,
      cover_r2_key: coverKey || null,
      is_new: data.is_new,
      is_sale: data.is_sale,
      discount: data.discount,
      status: 'active',
    }

    try {
      const res = await fetch('/api/products', {
        method: isEditMode ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error?.message ?? err.error ?? 'Failed to save product')
      }
      onOpenChange(false)
      onSuccess?.()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unknown error')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem]">
        <DialogHeader>
          <DialogTitle className="font-black uppercase tracking-tighter">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2">
          {formError && (
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              {formError}
            </div>
          )}

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Title *
            </Label>
            <Input {...register('title')} placeholder="Aura Dashboard" />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Description *
            </Label>
            <Textarea rows={4} {...register('description')} placeholder="A sleek admin dashboard..." />
            {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Price (USD) *
              </Label>
              <Input type="number" step="0.01" min="0" {...register('price', { valueAsNumber: true })} />
              {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Category *
              </Label>
              <select
                {...register('category')}
                className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium"
              >
                <option value="Website">Website</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="Extensions">Extensions</option>
                <option value="AI Agents">AI Agents</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Subcategory
            </Label>
            <Input {...register('subcategory')} placeholder="Frontend Only" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Tags (comma separated)
            </Label>
            <Input {...register('tags')} placeholder="React, Tailwind, Next.js" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Features (one per line)
            </Label>
            <Textarea
              rows={4}
              {...register('features')}
              placeholder={"Responsive design\nDark mode\nFramer Motion animations"}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Template ZIP file {!isEditMode && '*'}
            </Label>
            <input
              type="file"
              accept=".zip,application/zip,application/x-zip-compressed"
              onChange={handleTemplateUpload}
              disabled={uploading}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
            />
            {templateKey && (
              <p className="text-xs text-emerald-600 font-bold">✓ Template uploaded</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Cover image (optional)
            </Label>
            <input
              type="file"
              accept="image/webp,image/jpeg,image/png"
              onChange={handleCoverUpload}
              disabled={uploading}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
            />
            {coverKey && (
              <p className="text-xs text-emerald-600 font-bold">✓ Cover uploaded</p>
            )}
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('is_new')}
                className="rounded border-border"
              />
              <span className="text-sm font-bold">Mark as New</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('is_sale')}
                className="rounded border-border"
              />
              <span className="text-sm font-bold">On Sale</span>
            </label>
          </div>

          {/* Conditionally rendered discount field — uses useWatch, not watch() */}
          {isSale && (
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Discount (%)
              </Label>
              <Input
                type="number"
                step="1"
                min="0"
                max="90"
                {...register('discount', { valueAsNumber: true })}
              />
              {errors.discount && (
                <p className="text-xs text-destructive">{errors.discount.message}</p>
              )}
            </div>
          )}

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl font-bold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || uploading}
              className="rounded-xl font-black uppercase tracking-tight"
            >
              {isSubmitting
                ? isEditMode ? 'Saving...' : 'Creating...'
                : isEditMode ? 'Save Changes' : 'Create Product'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
