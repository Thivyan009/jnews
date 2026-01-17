import Link from "next/link"
import Image from "next/image"
import type { CustomAd } from "@/lib/types"

interface AdvertisementsProps {
  ads: CustomAd[]
}

export function Advertisements({ ads }: AdvertisementsProps) {
  // Filter for sidebar ads
  const sidebarAds = ads.filter(ad => ad.ad_type === 'sidebar' || !ad.ad_type)

  return (
    <div className="space-y-4">
      {/* Regular Advertisements */}
      {sidebarAds.length > 0 ? (
        sidebarAds.map((ad) => (
          <div key={ad.id} className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
            <div className="bg-muted/50 px-3 py-2 border-b border-border">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Advertisement</h3>
            </div>
            <div className="p-4">
              {ad.link_url ? (
                <Link 
                  href={ad.link_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  {ad.image_url ? (
                    <div className="relative w-full aspect-[6/5] rounded-lg overflow-hidden mb-2">
                      <Image
                        src={ad.image_url}
                        alt={ad.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-muted rounded-lg aspect-[6/5] flex items-center justify-center mb-2">
                      <div className="text-center p-4">
                        <p className="text-sm font-semibold text-foreground mb-1">{ad.title}</p>
                        {ad.description && (
                          <p className="text-xs text-muted-foreground">{ad.description}</p>
                        )}
                      </div>
                    </div>
                  )}
                  {ad.title && !ad.image_url && (
                    <h4 className="text-sm font-semibold text-foreground mb-1">{ad.title}</h4>
                  )}
                  {ad.description && ad.image_url && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{ad.description}</p>
                  )}
                </Link>
              ) : (
                <div>
                  {ad.image_url ? (
                    <div className="relative w-full aspect-[6/5] rounded-lg overflow-hidden mb-2">
                      <Image
                        src={ad.image_url}
                        alt={ad.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-muted rounded-lg aspect-[6/5] flex items-center justify-center mb-2">
                      <div className="text-center p-4">
                        <p className="text-sm font-semibold text-foreground mb-1">{ad.title}</p>
                        {ad.description && (
                          <p className="text-xs text-muted-foreground">{ad.description}</p>
                        )}
                      </div>
                    </div>
                  )}
                  {ad.title && !ad.image_url && (
                    <h4 className="text-sm font-semibold text-foreground mb-1">{ad.title}</h4>
                  )}
                  {ad.description && ad.image_url && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{ad.description}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))
      ) : (
        // Show placeholder ads if no ads are available
        <>
          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
            <div className="bg-muted/50 px-3 py-2 border-b border-border">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Advertisement</h3>
            </div>
            <div className="p-4">
              <div className="bg-muted rounded-lg aspect-[6/5] flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-sm text-muted-foreground mb-2">Advertisement Space</p>
                  <p className="text-xs text-muted-foreground">300x250</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
            <div className="bg-muted/50 px-3 py-2 border-b border-border">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Advertisement</h3>
            </div>
            <div className="p-4">
              <div className="bg-muted rounded-lg aspect-[6/5] flex items-center justify-center">
                <div className="text-center p-4">
                  <p className="text-sm text-muted-foreground mb-2">Advertisement Space</p>
                  <p className="text-xs text-muted-foreground">300x250</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Additional Advertisement Spaces */}
      <div>
        <h3 className="text-base sm:text-lg font-sans font-bold mb-3">Advertisement</h3>
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-sm text-muted-foreground mb-1">Advertisement Space</p>
            <p className="text-xs text-muted-foreground">Advertisements will appear here</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-sm text-muted-foreground mb-1">Advertisement Space</p>
            <p className="text-xs text-muted-foreground">Advertisements will appear here</p>
          </div>
        </div>
      </div>
    </div>
  )
}
