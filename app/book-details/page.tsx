'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Camera, Check, ChevronRight, GraduationCap, Heart, MapPin, MessageCircle, ShieldCheck, ShoppingBag, Truck, UserRound } from 'lucide-react'
import { SiteHeader } from '@/components/site/site-header'

const book = {
  title: 'Concepts of Physics', author: 'H. C. Verma', edition: 'Volume 1', publisher: 'Bharati Bhawan', isbn: '9788177091878', language: 'English', category: 'JEE & IIT', price: 250, original: 525, condition: 'Very good', city: 'Hyderabad',
  description: 'A well-maintained copy of Concepts of Physics, ideal for JEE preparation and Class 11 students. Selling because I have completed my entrance exam preparation.',
  seller: { name: 'Rahul Sharma', college: 'JNTUH College of Engineering', university: 'JNTUH', course: 'B.Tech · Computer Science', city: 'Hyderabad, Telangana' },
}
const photos = ['Front cover', 'Back cover', 'Inside pages', 'Book condition']
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`
const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60'
const outline = 'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-semibold transition hover:bg-secondary'
const heading = 'text-lg font-extrabold tracking-tight'

export default function BookDetailsPage() {
  const [photo, setPhoto] = useState(0)
  const [saved, setSaved] = useState(false)
  const [notice, setNotice] = useState('')
  const [coverFailed, setCoverFailed] = useState(false)
  const discount = Math.round((1 - book.price / book.original) * 100)

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-7xl md:border-x md:border-line">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-primary">Home</Link><ChevronRight className="size-3" />
          <Link href="/books" className="hover:text-primary">Books</Link><ChevronRight className="size-3" />
          <span>{book.category}</span><ChevronRight className="size-3" /><span aria-current="page" className="font-semibold text-foreground">{book.title}</span>
        </nav>
        <div className="grid lg:grid-cols-[1fr_1fr]">
          <section aria-label="Book gallery" className="min-w-0 border-b border-line p-4 sm:p-6 lg:border-r lg:p-8">
            <Link href="/books" className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> Back to books</Link>
            <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl border border-line bg-secondary p-8">
              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Pre-loved book</span>
              {photo === 0 && !coverFailed ? (
                <img src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`} alt={`${book.title} reference cover`} onError={() => setCoverFailed(true)} className="max-h-full max-w-[70%] rounded-r-md object-contain shadow-xl" />
              ) : (
                <div className="flex flex-col items-center gap-3 text-center text-muted-foreground"><BookOpen className="size-16 text-primary" /><p className="text-sm font-semibold">{photos[photo]}</p><p className="text-xs">Seller photo not available in this demo</p></div>
              )}
              <button type="button" aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={saved} onClick={() => setSaved(!saved)} className="absolute right-4 top-4 rounded-full border border-line bg-card p-3"><Heart className={`size-5 ${saved ? 'fill-primary text-primary' : ''}`} /></button>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {photos.map((label, index) => <button key={label} type="button" onClick={() => setPhoto(index)} aria-pressed={photo === index} className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center text-[10px] font-semibold ${photo === index ? 'border-primary bg-primary/5 text-primary' : 'border-line bg-card text-muted-foreground'}`}><Camera className="size-5" />{label}</button>)}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Reference cover shown for demonstration. Actual seller photos will appear here.</p>
          </section>
          <section className="border-b border-line p-4 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold"><span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{book.category}</span><span className="rounded-full bg-accent/30 px-3 py-1 text-accent-foreground">{book.condition}</span></div>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{book.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">By {book.author} · {book.edition}</p>
            <div className="mt-5 flex flex-wrap items-baseline gap-3"><span className="text-4xl font-black">{money(book.price)}</span><span className="text-sm text-muted-foreground line-through">{money(book.original)}</span><span className="rounded-md bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">{discount}% off</span></div>
            <p className="mt-2 text-xs text-muted-foreground">Save {money(book.original - book.price)} compared with the listed original price.</p>
            <div className="my-6 border-y border-line py-4"><div className="flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4 text-primary" />{book.city}</div><p className="mt-2 text-xs text-muted-foreground">Campus pickup available · Delivery to be arranged with seller</p></div>
            <div className="grid gap-3 sm:grid-cols-2"><button type="button" className={primary} onClick={() => setNotice('Checkout is not connected yet.')}><ShoppingBag className="size-4" /> Buy now</button><button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-foreground hover:bg-accent/80" onClick={() => setNotice('Offer functionality is not connected yet.')}>Make an offer</button><button type="button" className={`${outline} sm:col-span-2`} onClick={() => setNotice('Seller messaging is not connected yet.')}><MessageCircle className="size-4" /> Contact seller</button></div>
            {notice && <p role="status" className="mt-3 rounded-lg bg-secondary p-3 text-xs text-muted-foreground">{notice}</p>}
            <div className="mt-6 rounded-xl border border-line bg-card p-4"><div className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="size-5 text-primary" /> Buy with confidence</div><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Check the actual book photos and condition before paying. Never share OTPs or passwords with sellers.</p></div>
          </section>
        </div>
        <div className="grid lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0 lg:border-r lg:border-line">
            <section className="border-b border-line p-4 sm:p-6 lg:p-8"><h2 className={heading}>About this book</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{book.description}</p><h3 className="mt-6 text-sm font-bold">Condition notes</h3><div className="mt-3 space-y-3">{['Light highlighting on a few pages', 'No missing or torn pages', 'Minor wear on the cover', 'Binding is intact'].map(note => <div key={note} className="flex items-center gap-2 text-sm"><Check className="size-4 shrink-0 text-primary" />{note}</div>)}</div></section>
            <section className="border-b border-line p-4 sm:p-6 lg:p-8"><h2 className={heading}>Book specifications</h2><dl className="mt-4 divide-y divide-line rounded-xl border border-line">{Object.entries({Author:book.author, Publisher:book.publisher, ISBN:book.isbn, Edition:book.edition, Language:book.language, Format:'Paperback', Category:book.category}).map(([key,value]) => <div key={key} className="grid grid-cols-2 gap-3 px-4 py-3 text-sm"><dt className="text-muted-foreground">{key}</dt><dd className="font-medium break-words">{value}</dd></div>)}</dl></section>
          </div>
          <aside className="space-y-5 border-b border-line p-4 sm:p-6 lg:p-8">
            <section className="overflow-hidden rounded-2xl border border-line bg-card"><div className="border-b border-line bg-primary/5 px-5 py-4"><h2 className={heading}>Meet the seller</h2><p className="mt-1 text-xs text-muted-foreground">A fellow student passing books forward.</p></div><div className="p-5"><div className="flex items-center gap-3"><div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary"><UserRound className="size-7" /></div><div><h3 className="font-bold">{book.seller.name}</h3><p className="text-xs text-muted-foreground">Individual seller · Demo profile</p></div></div><div className="mt-5 space-y-4 border-t border-line pt-5"><div className="flex gap-3"><GraduationCap className="size-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold">{book.seller.college}</p><p className="mt-1 text-xs text-muted-foreground">{book.seller.university} · {book.seller.course}</p></div></div><div className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" /><p className="text-sm">{book.seller.city}</p></div></div><button type="button" className={`${outline} mt-5 w-full`} onClick={() => setNotice('Seller messaging is not connected yet.')}>Message seller <ArrowRight className="size-4" /></button></div></section>
            <section className="rounded-2xl border border-line p-5"><h2 className={heading}>Pickup & delivery</h2><div className="mt-4 flex gap-3"><GraduationCap className="size-5 shrink-0 text-primary" /><div><p className="text-sm font-bold">Campus pickup</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Arrange a meeting at a mutually agreed public location.</p></div></div><div className="mt-4 flex gap-3 border-t border-line pt-4"><Truck className="size-5 shrink-0 text-primary" /><div><p className="text-sm font-bold">Delivery</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Shipping availability and charges are not confirmed.</p></div></div></section>
          </aside>
        </div>
        <section className="p-4 sm:p-6 lg:p-8"><div className="mb-5 flex items-center justify-between gap-3"><h2 className={heading}>Explore similar books</h2><Link href="/books" className="flex items-center gap-1 text-xs font-bold text-primary">View all <ArrowRight className="size-4" /></Link></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[{title:'NCERT Physics',author:'NCERT',price:180,id:'ncert-physics'},{title:'Higher Engineering Mathematics',author:'B. S. Grewal',price:380,id:'grewal'},{title:'CBSE Question Bank',author:'Oswaal Books',price:220,id:'oswaal'},{title:'Objective NCERT at Your Fingertips',author:'MTG',price:350,id:'neet-biology'}].map(item => <Link key={item.id} href={`/books/${item.id}`} className="group overflow-hidden rounded-xl border border-line bg-card hover:border-primary"><div className="flex h-32 items-center justify-center bg-secondary"><BookOpen className="size-12 text-primary/60 transition group-hover:-translate-y-1" /></div><div className="p-4"><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.author}</p><p className="mt-3 font-black">{money(item.price)}</p></div></Link>)}</div></section>
        <div className="border-t border-line px-4 py-4 text-center text-xs text-muted-foreground">Sample listing for UI development. Seller details, prices and condition are illustrative.</div>
      </main>
    </div>
  )
}
