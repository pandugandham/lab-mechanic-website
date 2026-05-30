// src/components/GallerySection.test.jsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import GallerySection from './GallerySection';

const mockCategories = ['Microscope', 'Hot Air Oven', 'Water Bath'];

const mockItems = [
  {
    id: 'item-1',
    equipmentName: 'Olympus CX23 Microscope',
    category: 'Microscope',
    problemIdentified: 'Blurry image at high magnification',
    repairWorkDone: 'Cleaned objective lenses',
    partsAddressed: ['Objective lenses', 'Focus knob'],
    beforeImage: '',
    afterImage: '',
    finalStatus: 'Completed Successfully',
  },
  {
    id: 'item-2',
    equipmentName: 'Narang Hot Air Oven',
    category: 'Hot Air Oven',
    problemIdentified: 'Not reaching set temperature',
    repairWorkDone: 'Replaced heating element',
    partsAddressed: ['Heating element', 'Thermostat'],
    beforeImage: '',
    afterImage: '',
    finalStatus: 'Completed Successfully',
  },
  {
    id: 'item-3',
    equipmentName: 'Julabo Water Bath',
    category: 'Water Bath',
    problemIdentified: 'Not heating',
    repairWorkDone: 'Replaced immersion heater',
    partsAddressed: ['Immersion heater'],
    beforeImage: '',
    afterImage: '',
    finalStatus: 'Completed Successfully',
  },
];

describe('GallerySection', () => {
  it('renders all portfolio items by default (All filter)', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    expect(screen.getByText('Olympus CX23 Microscope')).toBeInTheDocument();
    expect(screen.getByText('Narang Hot Air Oven')).toBeInTheDocument();
    expect(screen.getByText('Julabo Water Bath')).toBeInTheDocument();
  });

  it('renders filter buttons for All and each category', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Microscope' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hot Air Oven' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Water Bath' })).toBeInTheDocument();
  });

  it('filters items when a category button is clicked', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    fireEvent.click(screen.getByRole('button', { name: 'Microscope' }));

    expect(screen.getByText('Olympus CX23 Microscope')).toBeInTheDocument();
    expect(screen.queryByText('Narang Hot Air Oven')).not.toBeInTheDocument();
    expect(screen.queryByText('Julabo Water Bath')).not.toBeInTheDocument();
  });

  it('shows all items again when All button is clicked after filtering', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    fireEvent.click(screen.getByRole('button', { name: 'Hot Air Oven' }));
    expect(screen.queryByText('Olympus CX23 Microscope')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText('Olympus CX23 Microscope')).toBeInTheDocument();
    expect(screen.getByText('Narang Hot Air Oven')).toBeInTheDocument();
    expect(screen.getByText('Julabo Water Bath')).toBeInTheDocument();
  });

  it('opens detail popup when a card is clicked', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    fireEvent.click(screen.getByLabelText('View details for Olympus CX23 Microscope'));

    // Popup should be present
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    // Popup shows all fields including parts addressed
    expect(dialog).toHaveTextContent('Blurry image at high magnification');
    expect(dialog).toHaveTextContent('Cleaned objective lenses');
    expect(dialog).toHaveTextContent('Objective lenses');
    expect(dialog).toHaveTextContent('Focus knob');
    expect(dialog).toHaveTextContent('Completed Successfully');
  });

  it('closes detail popup when close button is clicked', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    fireEvent.click(screen.getByLabelText('View details for Olympus CX23 Microscope'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Close details'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes detail popup when clicking outside (overlay)', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    fireEvent.click(screen.getByLabelText('View details for Olympus CX23 Microscope'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click the overlay div directly (which has role="dialog")
    const overlay = screen.getByRole('dialog');
    fireEvent.click(overlay);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('marks the active filter button with aria-pressed', () => {
    render(<GallerySection portfolioItems={mockItems} categories={mockCategories} />);

    const allButton = screen.getByRole('button', { name: 'All' });
    const microscopeButton = screen.getByRole('button', { name: 'Microscope' });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(microscopeButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(microscopeButton);
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(microscopeButton).toHaveAttribute('aria-pressed', 'true');
  });
});
