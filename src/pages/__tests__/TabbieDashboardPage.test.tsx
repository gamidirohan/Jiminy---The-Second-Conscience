import { render, screen } from "@testing-library/react"
import { TabbieDashboardPage } from "@/pages/TabbieDashboardPage"

describe("TabbieDashboardPage", () => {
  it("renders the Tabbie dashboard shell", async () => {
    render(<TabbieDashboardPage isMobileView={false} />)

    expect(await screen.findByText(/Tabbie Dashboard/i)).toBeInTheDocument()
  })
})
