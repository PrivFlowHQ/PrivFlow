import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ListItem } from '../../../components/ui/ListItem';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { Text } from 'react-native';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('ListItem', () => {
  it('renders title, subtitle, iconLeft, badge and chevron', () => {
    const { getByText } = renderWithTheme(
      <ListItem
        title="Tasks"
        subtitle="5 pending"
        iconLeft={<Text>L</Text>}
        badge={<Text>1</Text>}
        showChevron
        testID="item"
      />,
    );
    expect(getByText('Tasks')).toBeTruthy();
    expect(getByText('5 pending')).toBeTruthy();
    expect(getByText('L')).toBeTruthy();
    expect(getByText('1')).toBeTruthy();
    // Chevron › is rendered when showChevron=true
    expect(getByText('›')).toBeTruthy();
  });

  it('renders iconRight when provided and handles onPress', () => {
    const onPress = jest.fn();
    const { getByText, getByTestId } = renderWithTheme(
      <ListItem
        title="Inbox"
        iconRight={<Text>R</Text>}
        onPress={onPress}
        testID="pressable"
      />,
    );
    expect(getByText('R')).toBeTruthy();
    fireEvent.press(getByTestId('pressable'));
    expect(onPress).toHaveBeenCalled();
  });
});
