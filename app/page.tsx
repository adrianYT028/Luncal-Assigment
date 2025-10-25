import ProfileWidget from '@/components/ProfileWidget'
import GalleryWidget from '@/components/GalleryWidget'

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-[1440px] h-full flex flex-col md:flex-row gap-6">
        <div className="flex-1 md:block hidden" />
        
        <div className="flex-1 flex flex-col gap-5">
          <ProfileWidget />
          <GalleryWidget />
        </div>
      </div>
    </main>
  )
}
