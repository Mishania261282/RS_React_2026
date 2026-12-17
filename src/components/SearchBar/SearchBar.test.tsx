import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('calls onSearch with trimmed city name on submit', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar units="metric" isLoading={false} onSearch={onSearch} onUnitsChange={vi.fn()} />,
    );

    const input = screen.getByLabelText(/city name/iu);
    fireEvent.change(input, { target: { value: '  Minsk  ' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('Minsk');
  });

  it('calls onUnitsChange when clicking °F button', () => {
    const onUnitsChange = vi.fn();
    render(
      <SearchBar
        units="metric"
        isLoading={false}
        onSearch={vi.fn()}
        onUnitsChange={onUnitsChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: '°F' }));
    expect(onUnitsChange).toHaveBeenCalledWith('imperial');
  });
});
