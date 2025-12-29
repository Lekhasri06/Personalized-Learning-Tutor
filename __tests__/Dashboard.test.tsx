import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Dashboard from '@/app/page'

describe('Dashboard', () => {
    it('renders the welcome message', () => {
        render(<Dashboard />)

        const heading = screen.getByText(/Welcome back, Alex/i)
        expect(heading).toBeInTheDocument()
    })

    it('renders all subject cards', () => {
        render(<Dashboard />)

        expect(screen.getByText('Mathematics')).toBeInTheDocument()
        expect(screen.getByText('Physics')).toBeInTheDocument()
        expect(screen.getByText('Computer Science')).toBeInTheDocument()
        expect(screen.getByText('History')).toBeInTheDocument()
    })

    it('renders progress information', () => {
        render(<Dashboard />)

        // Check for progress percentages
        expect(screen.getByText('65%')).toBeInTheDocument()
        expect(screen.getByText('40%')).toBeInTheDocument()
    })
})
