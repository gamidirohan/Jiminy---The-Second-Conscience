import TabbieApp from "@/tabbie/App"

interface TabbieDashboardPageProps {
  isMobileView: boolean
}

export const TabbieDashboardPage = ({ isMobileView }: TabbieDashboardPageProps) => {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-hidden rounded-xl bg-background text-foreground">
        <TabbieApp />
      </div>
    </div>
  )
}
