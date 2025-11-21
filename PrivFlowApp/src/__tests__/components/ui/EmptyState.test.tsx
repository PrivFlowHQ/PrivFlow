import React from 'react';
import { render, fireEvent, cleanup } from '@testing-library/react-native';
import { Text } from 'react-native';
import { EmptyState } from '../../../components/ui/EmptyState';
import { ThemeProvider } from '../../../theme';

const renderWithTheme = (component: React.ReactElement) =>
  render(<ThemeProvider>{component}</ThemeProvider>);

describe('EmptyState', () => {
  afterEach(() => {
    cleanup();
  });
  it('renders with string icon', () => {
    const { getByText } = renderWithTheme(
      <EmptyState
        icon="📭"
        title="No items"
        description="Add your first item"
      />,
    );
    expect(getByText('📭')).toBeTruthy();
    expect(getByText('No items')).toBeTruthy();
    expect(getByText('Add your first item')).toBeTruthy();
  });

  it('renders with custom icon component', () => {
    const CustomIcon = <Text testID="custom-icon">🎨</Text>;
    const { getByTestId } = renderWithTheme(
      <EmptyState icon={CustomIcon} title="Custom Icon" />,
    );
    expect(getByTestId('custom-icon')).toBeTruthy();
  });

  it('renders without description', () => {
    const { getByText, queryByText } = renderWithTheme(
      <EmptyState icon="📝" title="Title Only" />,
    );
    expect(getByText('Title Only')).toBeTruthy();
    expect(queryByText('description')).toBeNull();
  });

  it('renders with action button', () => {
    const onActionMock = jest.fn();
    const { getByText } = renderWithTheme(
      <EmptyState
        icon="➕"
        title="No Data"
        description="Get started"
        actionText="Add Item"
        onAction={onActionMock}
      />,
    );
    const button = getByText('Add Item');
    expect(button).toBeTruthy();

    fireEvent.press(button);
    expect(onActionMock).toHaveBeenCalledTimes(1);
  });

  it('does not render action button if actionText is missing', () => {
    const onActionMock = jest.fn();
    const { queryByText } = renderWithTheme(
      <EmptyState icon="📋" title="Empty" onAction={onActionMock} />,
    );
    expect(queryByText('button')).toBeNull();
  });

  it('does not render action button if onAction is missing', () => {
    const { queryByText } = renderWithTheme(
      <EmptyState icon="📋" title="Empty" actionText="Add" />,
    );
    expect(queryByText('Add')).toBeNull();
  });
});
