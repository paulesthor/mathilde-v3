import SidebarNav from './SidebarNav';

export default function SplitLayout({ children }) {
    return (
        <div className="min-h-screen-dvh flex flex-col lg:flex-row bg-background w-full overflow-hidden">

            {/* 
        LEFT PANE (Desktop Fixed) 
        Takes up 20% of the screen width, acting as the anchor. Now colored in brand Green.
      */}
            <aside className="w-full lg:w-[20%] lg:h-screen-dvh lg:flex-shrink-0 lg:sticky lg:top-0 bg-primary shadow-[10px_0_30px_-15px_rgba(0,0,0,0.15)] z-20 xl:w-[18%]">
                <SidebarNav />
            </aside>

            {/* 
        RIGHT PANE (Scrollable Content)
        Takes up remaining 80%, scrolls independently on desktop to create the "scrollytelling" feel.
        Custom 'no-scrollbar' class applied to hide the scrollbar for cleanliness.
      */}
            <main className="w-full lg:w-[80%] xl:w-[82%] lg:h-screen-dvh lg:overflow-y-auto no-scrollbar relative pt-20 lg:pt-0 pb-16 lg:pb-0 z-10 bg-background">
                <div className="w-full h-full">
                    {children}
                </div>
            </main>

        </div>
    );
}
